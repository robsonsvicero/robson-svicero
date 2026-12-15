/**
 * Testes da demonstração do Binho com IA: engine da janela e rota
 * /api/binho-demo (sem chave, com Groq simulada e tetos de cota).
 * Rodar: node scripts/test-binho-demo.mjs
 */
import assert from "node:assert/strict";
import express from "express";
import { criarHandlerBinhoDemo } from "../binhoDemoAi.js";
import {
  estadoInicialDemo,
  responderDemo,
} from "../src/components/BinhoDemo/binhoDemoEngine.js";

// --- Engine: roteiro local e marcação de texto livre ---
let estado = estadoInicialDemo();
let resultado = responderDemo(estado, "2");
assert.ok(!resultado.precisaIA, "opção do menu não chama IA");
assert.match(resultado.resposta, /Automação|automação/);

resultado = responderDemo(estado, "quanto custa um site?");
assert.ok(!resultado.precisaIA, "preço é regra, sem IA");
assert.ok(!/R\$/.test(resultado.resposta), "preço sem valores");

resultado = responderDemo(estado, "vocês atendem clínica de fisioterapia?");
assert.equal(resultado.precisaIA, true, "texto livre marca precisaIA");
assert.match(resultado.resposta, /limite|descansando/, "reserva honesto presente");

resultado = responderDemo(estado, "3");
estado = resultado.estado;
resultado = responderDemo(estado, "sim");
estado = resultado.estado;
resultado = responderDemo(estado, "Maria");
assert.ok(!resultado.precisaIA, "qualificação não chama IA");
assert.match(resultado.resposta, /Prazer, Maria/);

// --- Rota: servidor de teste com Groq simulada ---
function subirServidor(opcoes) {
  const app = express();
  app.use(express.json({ limit: "2kb" }));
  app.post("/api/binho-demo", criarHandlerBinhoDemo(opcoes));
  return new Promise((resolve) => {
    const servidor = app.listen(0, "127.0.0.1", () =>
      resolve({ servidor, url: `http://127.0.0.1:${servidor.address().port}/api/binho-demo` }),
    );
  });
}

async function postar(url, corpo, headers = {}) {
  const resposta = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(corpo),
  });
  return { status: resposta.status, dados: await resposta.json() };
}

// Sem GROQ_API_KEY: indisponível gracioso, janela segue com regras.
{
  const { servidor, url } = await subirServidor({ env: {} });
  const { status, dados } = await postar(url, { sessao: "sessao-teste-1", texto: "oi?" });
  assert.equal(status, 503);
  assert.equal(dados.motivo, "indisponivel");
  servidor.close();
}

// Com chave e Groq simulada: responde, respeita teto de sessão e valida entrada.
{
  let chamadas = 0;
  const fetchMock = async (_url, opcoes) => {
    chamadas += 1;
    const corpo = JSON.parse(opcoes.body);
    assert.equal(corpo.model, "openai/gpt-oss-120b");
    assert.equal(corpo.max_completion_tokens, 500);
    assert.equal(corpo.reasoning_effort, "low");
    assert.equal(corpo.include_reasoning, false);
    assert.match(corpo.messages[0].content, /Você é o Binho/);
    return {
      ok: true,
      status: 200,
      json: async () => ({
        choices: [{ finish_reason: "stop", message: { content: "Atendo sim! Digite *3* para o diagnóstico gratuito." } }],
      }),
    };
  };
  const { servidor, url } = await subirServidor({
    env: { GROQ_API_KEY: "chave-de-teste", BINHO_DEMO_LIMITE_DIA: "100" },
    fetchImpl: fetchMock,
    siteUrl: "https://robsonsvicero.com.br",
  });

  const primeira = await postar(url, { sessao: "sessao-teste-2", texto: "atendem pet shop?" });
  assert.equal(primeira.status, 200);
  assert.equal(primeira.dados.ok, true);
  assert.match(primeira.dados.resposta, /Atendo sim/);
  assert.equal(primeira.dados.restantes, 4);

  for (let i = 0; i < 4; i += 1) {
    const r = await postar(url, { sessao: "sessao-teste-2", texto: "outra pergunta" });
    assert.equal(r.status, 200);
  }
  const sexta = await postar(url, { sessao: "sessao-teste-2", texto: "mais uma" });
  assert.equal(sexta.status, 429);
  assert.equal(sexta.dados.motivo, "limite_sessao");
  assert.equal(chamadas, 5, "Groq só é chamada dentro do teto");

  const longa = await postar(url, { sessao: "sessao-teste-3", texto: "a".repeat(301) });
  assert.equal(longa.status, 400);

  const origemRuim = await postar(
    url,
    { sessao: "sessao-teste-3", texto: "oi?" },
    { Origin: "https://site-de-outra-pessoa.example" },
  );
  assert.equal(origemRuim.status, 403);

  servidor.close();
}

// Teto diário global configurável.
{
  const fetchMock = async () => ({
    ok: true,
    status: 200,
    json: async () => ({ choices: [{ message: { content: "Oi!" } }] }),
  });
  const { servidor, url } = await subirServidor({
    env: { GROQ_API_KEY: "chave-de-teste", BINHO_DEMO_LIMITE_DIA: "2" },
    fetchImpl: fetchMock,
  });
  assert.equal((await postar(url, { sessao: "sessao-dia-01", texto: "oi?" })).status, 200);
  assert.equal((await postar(url, { sessao: "sessao-dia-02", texto: "oi?" })).status, 200);
  const terceira = await postar(url, { sessao: "sessao-dia-03", texto: "oi?" });
  assert.equal(terceira.status, 429);
  assert.equal(terceira.dados.motivo, "limite_dia");
  servidor.close();
}

// Falha da Groq devolve a cota e responde indisponível.
{
  const fetchMock = async () => ({ ok: false, status: 500, json: async () => ({}) });
  const { servidor, url } = await subirServidor({
    env: { GROQ_API_KEY: "chave-de-teste" },
    fetchImpl: fetchMock,
  });
  const r = await postar(url, { sessao: "sessao-falha-1", texto: "oi?" });
  assert.equal(r.status, 502);
  assert.equal(r.dados.motivo, "indisponivel");
  servidor.close();
}

// Resposta truncada (finish_reason length): repete com mais orçamento e
// entrega a resposta completa; se truncar de novo, cai no indisponível
// honesto em vez de entregar frase cortada.
{
  let chamadas = 0;
  const fetchMock = async (_url, opcoes) => {
    chamadas += 1;
    const corpo = JSON.parse(opcoes.body);
    if (chamadas === 1) {
      assert.equal(corpo.max_completion_tokens, 500);
      return {
        ok: true,
        status: 200,
        json: async () => ({
          choices: [{ finish_reason: "length", message: { content: "Com um site bem estruturado e a automação certa," } }],
        }),
      };
    }
    assert.equal(corpo.max_completion_tokens, 900, "repetição usa orçamento maior");
    return {
      ok: true,
      status: 200,
      json: async () => ({
        choices: [{ finish_reason: "stop", message: { content: "Atendo sim, clínica de fisioterapia é bem o perfil. Digite *3* para o diagnóstico gratuito." } }],
      }),
    };
  };
  const { servidor, url } = await subirServidor({
    env: { GROQ_API_KEY: "chave-de-teste" },
    fetchImpl: fetchMock,
  });
  const r = await postar(url, { sessao: "sessao-trunc-1", texto: "vocês atendem clínica de fisioterapia?" });
  assert.equal(r.status, 200);
  assert.match(r.dados.resposta, /diagnóstico gratuito\.$/);
  assert.equal(chamadas, 2, "truncou uma vez, repetiu uma vez");
  servidor.close();
}
{
  const fetchMock = async () => ({
    ok: true,
    status: 200,
    json: async () => ({
      choices: [{ finish_reason: "length", message: { content: "frase cortada no meio," } }],
    }),
  });
  const { servidor, url } = await subirServidor({
    env: { GROQ_API_KEY: "chave-de-teste" },
    fetchImpl: fetchMock,
  });
  const r = await postar(url, { sessao: "sessao-trunc-2", texto: "pergunta longa?" });
  assert.equal(r.status, 502, "truncamento repetido não entrega frase cortada");
  assert.equal(r.dados.motivo, "indisponivel");
  servidor.close();
}

console.log("Todos os testes da demonstração do Binho passaram.");
