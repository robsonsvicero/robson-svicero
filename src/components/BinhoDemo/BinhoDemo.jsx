import { useEffect, useRef, useState } from "react";
import { RotateCcw, SendHorizontal } from "lucide-react";
import {
  MENSAGEM_INICIAL,
  botoesRapidosDemo,
  estadoInicialDemo,
  responderDemo,
} from "./binhoDemoEngine.js";

/**
 * Janela de conversa emulada do Binho (demonstração).
 *
 * A conversa roda no navegador pela engine de regras
 * (binhoDemoEngine.js) — sem API, sem cota de IA e sem coletar dado
 * nenhum: o estado vive só neste componente e some ao sair da página.
 * Quando houver VPS, a engine local é trocada pelo endpoint do n8n
 * mantendo a mesma interface; esta janela não muda.
 */

// Teto de mensagens por sessão, coerente com a especificação da janela
// pública: ao atingir, a demonstração encerra com convite ao WhatsApp.
const LIMITE_MENSAGENS = 30;
const TAMANHO_MAXIMO = 300;

const MENSAGEM_LIMITE =
  "Nossa conversa de demonstração chegou ao limite por aqui. 🙂 Para continuar de verdade — e com o Robson do outro lado — use o botão de WhatsApp ao lado da conversa. Ou recomece a demonstração pelo botão acima da janela.";

/** Converte o negrito estilo WhatsApp (*assim*) em <strong>, sem HTML cru. */
function renderizarTexto(texto) {
  return texto.split("\n").map((linha, indiceLinha) => (
    <span key={indiceLinha} className="binho-demo-linha">
      {linha.split(/(\*[^*]+\*)/g).map((trecho, indiceTrecho) =>
        trecho.startsWith("*") && trecho.endsWith("*") && trecho.length > 2 ? (
          <strong key={indiceTrecho}>{trecho.slice(1, -1)}</strong>
        ) : (
          <span key={indiceTrecho}>{trecho}</span>
        ),
      )}
    </span>
  ));
}

let proximoId = 1;
function novaMensagem(autor, texto) {
  return { id: proximoId++, autor, texto };
}

export default function BinhoDemo() {
  const [mensagens, setMensagens] = useState(() => [
    novaMensagem("binho", MENSAGEM_INICIAL),
  ]);
  const [estado, setEstado] = useState(estadoInicialDemo);
  const [rascunho, setRascunho] = useState("");
  const [digitando, setDigitando] = useState(false);
  const [enviadas, setEnviadas] = useState(0);
  const logRef = useRef(null);
  const timeoutRef = useRef(null);

  const limiteAtingido = enviadas >= LIMITE_MENSAGENS;

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [mensagens, digitando]);

  useEffect(() => () => window.clearTimeout(timeoutRef.current), []);

  function enviar(textoBruto) {
    const texto = String(textoBruto || "").trim().slice(0, TAMANHO_MAXIMO);
    if (!texto || digitando || limiteAtingido) return;

    const total = enviadas + 1;
    setEnviadas(total);
    setMensagens((atuais) => [...atuais, novaMensagem("visitante", texto)]);
    setRascunho("");
    setDigitando(true);

    const { resposta, estado: novoEstado } = responderDemo(estado, texto);
    const textoFinal = total >= LIMITE_MENSAGENS ? MENSAGEM_LIMITE : resposta;

    // Pausa curta para a conversa respirar como numa conversa real.
    timeoutRef.current = window.setTimeout(() => {
      setEstado(novoEstado);
      setMensagens((atuais) => [...atuais, novaMensagem("binho", textoFinal)]);
      setDigitando(false);
    }, 450);
  }

  function recomeçar() {
    window.clearTimeout(timeoutRef.current);
    setMensagens([novaMensagem("binho", MENSAGEM_INICIAL)]);
    setEstado(estadoInicialDemo());
    setRascunho("");
    setDigitando(false);
    setEnviadas(0);
  }

  function aoEnviarFormulario(evento) {
    evento.preventDefault();
    enviar(rascunho);
  }

  return (
    <div className="binho-demo">
      <div className="binho-demo-cabecalho">
        <img className="binho-demo-avatar" src="/assets/images/binho-avatar.svg" alt="" width="40" height="40" />
        <div className="binho-demo-identidade">
          <strong>Binho</strong>
          <span>Atendente virtual do Robson Svicero</span>
        </div>
        <span className="binho-demo-selo">Demonstração</span>
        <button
          type="button"
          className="binho-demo-recomecar"
          onClick={recomeçar}
          aria-label="Recomeçar a demonstração"
          title="Recomeçar a demonstração"
        >
          <RotateCcw size={16} aria-hidden="true" />
        </button>
      </div>

      <div
        className="binho-demo-log"
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label="Conversa de demonstração com o Binho"
      >
        {mensagens.map((mensagem) => (
          <div
            key={mensagem.id}
            className={`binho-demo-balao binho-demo-balao--${mensagem.autor}`}
          >
            {renderizarTexto(mensagem.texto)}
          </div>
        ))}
        {digitando && (
          <div className="binho-demo-balao binho-demo-balao--binho binho-demo-digitando" aria-hidden="true">
            <span /><span /><span />
          </div>
        )}
      </div>

      {!limiteAtingido && (
        <div className="binho-demo-rapidos" aria-label="Opções rápidas">
          {botoesRapidosDemo(estado).map((botao) => (
            <button
              key={botao.mensagem + botao.rotulo}
              type="button"
              className="binho-demo-rapido"
              onClick={() => enviar(botao.mensagem)}
              disabled={digitando}
            >
              {botao.rotulo}
            </button>
          ))}
        </div>
      )}

      <form className="binho-demo-form" onSubmit={aoEnviarFormulario}>
        <label className="binho-demo-sr" htmlFor="binho-demo-campo">
          Digite sua mensagem para o Binho
        </label>
        <input
          id="binho-demo-campo"
          type="text"
          value={rascunho}
          onChange={(evento) => setRascunho(evento.target.value)}
          placeholder={
            limiteAtingido
              ? "Demonstração encerrada — chame no WhatsApp"
              : "Digite uma mensagem ou o número da opção…"
          }
          maxLength={TAMANHO_MAXIMO}
          disabled={limiteAtingido}
          autoComplete="off"
        />
        <button
          type="submit"
          className="binho-demo-enviar"
          disabled={digitando || limiteAtingido || !rascunho.trim()}
          aria-label="Enviar mensagem"
        >
          <SendHorizontal size={18} aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
