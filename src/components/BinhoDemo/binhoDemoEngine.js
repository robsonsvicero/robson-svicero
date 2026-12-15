/**
 * Engine da demonstração do Binho no site.
 *
 * O roteiro por regras da automação real no WhatsApp (menu 1–5,
 * respostas prontas, preço sem valores, humano, qualificação Q1–Q5 com
 * memória e escapes) roda 100% no navegador, sem custo. Só o texto
 * livre fora do roteiro sai daqui marcado com `precisaIA: true`: a
 * janela chama a rota /api/binho-demo do servidor do site, que responde
 * com a IA e o prompt fechado do Binho, com tetos de cota por
 * sessão/IP/dia. Se a rota falhar ou o teto bater, vale a resposta
 * honesta de demonstração que esta engine já devolve.
 *
 * Textos: mesmos da automação real (voz do Binho, Robson em terceira
 * pessoa), com duas adaptações para a janela do site:
 * - "humano"/opção 5 convida para o WhatsApp de verdade (botão ao lado);
 * - o encerramento mostra como seria, sem coletar dado nem prometer
 *   aviso ao Robson.
 */

export const ETAPA_MENU = "menu";

export function estadoInicialDemo() {
  return { etapa: ETAPA_MENU, respostas: {} };
}

const MENU_OPCOES = `Digite o número da opção que você quer:
1️⃣ Sites profissionais
2️⃣ Automação de atendimento
3️⃣ Diagnóstico gratuito
4️⃣ Como funciona o trabalho
5️⃣ Falar com o Robson`;

export const MENSAGEM_INICIAL = `Oi! Eu sou o *Binho*, o atendente virtual do Robson Svicero. 🦊

O Robson cria sites profissionais e automações inteligentes de atendimento para pequenos negócios.

Como posso te ajudar? ${MENU_OPCOES}`;

const RESPOSTAS = {
  sites: `O Robson cria sites profissionais para pequenos negócios se apresentarem melhor na internet: Landing Page, Site One Page ou Site Institucional com Blog.

O trabalho sempre começa por um diagnóstico do negócio — antes de falar de site. A partir dele, ele define o formato certo para o seu momento.

Quer que eu te conte como funciona o diagnóstico gratuito? Digite *3*.
Ou digite *menu* para voltar, *humano* para falar com o Robson.`,

  automacao: `O Robson implanta e administra a automação do atendimento no WhatsApp para pequenos negócios: respostas às dúvidas frequentes, apresentação de serviços e horários, qualificação de quem chega e passagem para uma pessoa quando precisa.

Não é um robô instalado e abandonado — ele cuida da automação para você, com capacidade mensal definida e sem custo surpresa.

Inclusive, sou eu, o Binho, uma automação como essa te atendendo agora. 🙂

Quer saber se faz sentido para o seu negócio? Digite *humano* e o Robson faz uma análise gratuita do seu atendimento.
Ou digite *menu* para voltar.`,

  diagnostico: `O *Diagnóstico C.L.A.R.O.* é uma análise gratuita da presença digital do seu negócio: clareza da mensagem, legitimidade, acessibilidade, relevância e orientação para o próximo passo.

Você recebe os pontos principais do que está funcionando e do que está travando — sem compromisso. A partir dele, você decide se quer seguir com um site, uma automação ou os dois.

Para preparar o diagnóstico, preciso de algumas informações rápidas. Posso perguntar?
Digite *sim* para começar, *menu* para voltar ou *humano* para falar com o Robson.`,

  comoFunciona: `O trabalho do Robson funciona assim:

1. *Diagnóstico* — ele entende o negócio antes de propor qualquer coisa.
2. *Proposta sob medida* — escopo, etapas e prazo definidos, sem preço de tabela.
3. *Execução com acompanhamento* — você sabe em que etapa o projeto está.
4. *Entrega e suporte* — 2 revisões por projeto e domínio registrado no seu nome.

Quer começar pelo diagnóstico gratuito? Digite *3*.
Ou digite *menu* para voltar, *humano* para falar com o Robson.`,

  preco: `Cada projeto é orçado sob medida, depois de entender o negócio e definir o escopo — por isso o Robson não trabalha com preço de tabela.

O diagnóstico gratuito é justamente o primeiro passo: com ele, você recebe a proposta certa para o seu momento, sem compromisso. Digite *3* para conhecer.`,

  // Adaptação da janela: aqui não dá para "chamar o Robson" dentro da
  // demonstração — o caminho real é o botão de WhatsApp ao lado da janela.
  humano: `Claro! Nesta janela eu sou só uma demonstração, então não consigo chamar o Robson por aqui.

Para falar com ele de verdade, use o botão de WhatsApp ao lado desta conversa — ele responde em horário comercial, assim que possível. Se quiser adiantar, já conte na mensagem o que você procura. 🙂`,

  cancelado: `Tudo bem, cancelei por aqui. Quando quiser recomeçar, digite *menu*.`,

  semConfirmacao: `Sem problema! Digite *menu* para ver as opções ou me diga como posso ajudar.`,

  // Texto livre fora do roteiro: quem responde é a IA, via servidor.
  // Este texto é o reserva honesto para quando a IA está indisponível
  // ou o teto de perguntas livres da demonstração foi atingido.
  textoLivre: `Boa pergunta! Nesta demonstração, as perguntas livres têm um limite — e o meu por aqui já foi atingido ou a IA está descansando agora.

Na automação de verdade, é a inteligência artificial que cuida dessa parte, com as regras do negócio, sem esse teto de demonstração.

Aqui você pode testar o menu e a qualificação. ${MENU_OPCOES}

Ou, se preferir perguntar direto ao Robson, use o botão de WhatsApp ao lado da conversa.`,
};

const PERGUNTAS = {
  q1_nome: () => "Qual é o seu nome?",
  q2_negocio: (r) =>
    `Prazer, ${r.nome}! Qual é o seu negócio? (ex.: clínica de fisioterapia, pet shop, escritório de contabilidade)`,
  q3_canal: () =>
    "Hoje, como os clientes chegam até você? (indicação, Instagram, Google, só WhatsApp...)",
  q4_necessidade: () =>
    "O que você sente que mais falta hoje: se apresentar melhor na internet, organizar o atendimento, ou os dois?",
  q5_horario: () =>
    "Qual o melhor horário para o Robson te responder com o diagnóstico?",
};

// etapa atual -> [campo gravado, próxima etapa]
const FLUXO_QUALIFICACAO = {
  q1_nome: ["nome", "q2_negocio"],
  q2_negocio: ["negocio", "q3_canal"],
  q3_canal: ["canal", "q4_necessidade"],
  q4_necessidade: ["necessidade", "q5_horario"],
  q5_horario: ["horario", "concluido"],
};

function encerramento(respostas) {
  // Adaptação da janela: mostra como seria, sem coletar dado nem
  // prometer aviso ao Robson.
  return `Obrigado, ${respostas.nome}! Registrei suas informações aqui na demonstração.

No atendimento de verdade, é neste ponto que o Robson receberia o resumo da conversa — seu negócio, como os clientes chegam hoje, o que mais falta e o horário que você indicou (${respostas.horario}) — e te responderia no WhatsApp com o diagnóstico, sem você precisar repetir nada.

Quer viver isso de verdade? Use o botão de WhatsApp ao lado da conversa. Ou digite *menu* para testar outra opção. 🙂`;
}

function normalizar(texto) {
  return String(texto || "").toLowerCase().trim();
}

const SAUDACOES_EXATAS = ["oi", "olá", "ola", "menu"];
const SAUDACOES_CONTEM = ["bom dia", "boa tarde", "boa noite"];
const TERMOS_PRECO = ["preço", "preco", "quanto custa", "valor"];

/**
 * Recebe o estado atual da conversa e a mensagem da pessoa.
 * Retorna { resposta, estado } — estado novo, sem mutar o anterior.
 */
export function responderDemo(estado, textoOriginal) {
  const texto = String(textoOriginal || "").trim();
  const limpo = normalizar(texto);
  const etapa = estado?.etapa || ETAPA_MENU;
  const respostas = { ...(estado?.respostas || {}) };

  const irParaMenu = (resposta) => ({
    resposta,
    estado: { etapa: ETAPA_MENU, respostas },
  });

  // Escapes valem em qualquer ponto da qualificação/confirmação,
  // igual à automação real.
  const emQualificacao = etapa !== ETAPA_MENU && etapa !== "concluido";
  if (emQualificacao) {
    if (limpo === "menu") return irParaMenu(MENSAGEM_INICIAL);
    if (limpo === "humano") return irParaMenu(RESPOSTAS.humano);
    if (limpo === "cancelar") return irParaMenu(RESPOSTAS.cancelado);
  }

  // Porta de entrada do diagnóstico: confirmação antes das perguntas.
  if (etapa === "confirmar_diagnostico") {
    if (limpo === "sim") {
      return {
        resposta: PERGUNTAS.q1_nome(respostas),
        estado: { etapa: "q1_nome", respostas },
      };
    }
    return irParaMenu(RESPOSTAS.semConfirmacao);
  }

  // Qualificação Q1–Q5: a mensagem é a resposta da pergunta atual.
  if (FLUXO_QUALIFICACAO[etapa]) {
    const [campo, proxima] = FLUXO_QUALIFICACAO[etapa];
    respostas[campo] = texto;
    if (proxima === "concluido") {
      return {
        resposta: encerramento(respostas),
        estado: { etapa: "concluido", respostas },
      };
    }
    return {
      resposta: PERGUNTAS[proxima](respostas),
      estado: { etapa: proxima, respostas },
    };
  }

  // Menu e regras (etapa menu ou concluido).
  if (SAUDACOES_EXATAS.includes(limpo) || SAUDACOES_CONTEM.some((s) => limpo.includes(s))) {
    return irParaMenu(MENSAGEM_INICIAL);
  }
  if (limpo === "1") return irParaMenu(RESPOSTAS.sites);
  if (limpo === "2") return irParaMenu(RESPOSTAS.automacao);
  if (limpo === "3") {
    return {
      resposta: RESPOSTAS.diagnostico,
      estado: { etapa: "confirmar_diagnostico", respostas },
    };
  }
  if (limpo === "4") return irParaMenu(RESPOSTAS.comoFunciona);
  if (limpo === "5" || limpo === "humano") return irParaMenu(RESPOSTAS.humano);
  if (limpo === "cancelar") return irParaMenu(RESPOSTAS.cancelado);
  if (TERMOS_PRECO.some((t) => limpo.includes(t))) return irParaMenu(RESPOSTAS.preco);

  // Fora do roteiro: a janela tenta a IA no servidor; `resposta` é o
  // reserva honesto se ela não responder.
  return { ...irParaMenu(RESPOSTAS.textoLivre), precisaIA: true };
}

/** Botões rápidos coerentes com a etapa atual da conversa. */
export function botoesRapidosDemo(estado) {
  const etapa = estado?.etapa || ETAPA_MENU;
  if (etapa === "confirmar_diagnostico") {
    return [
      { rotulo: "Sim, pode perguntar", mensagem: "sim" },
      { rotulo: "Voltar ao menu", mensagem: "menu" },
      { rotulo: "Falar com o Robson", mensagem: "humano" },
    ];
  }
  if (FLUXO_QUALIFICACAO[etapa]) {
    return [
      { rotulo: "Menu", mensagem: "menu" },
      { rotulo: "Falar com o Robson", mensagem: "humano" },
      { rotulo: "Cancelar", mensagem: "cancelar" },
    ];
  }
  return [
    { rotulo: "1 · Sites", mensagem: "1" },
    { rotulo: "2 · Automação", mensagem: "2" },
    { rotulo: "3 · Diagnóstico gratuito", mensagem: "3" },
    { rotulo: "4 · Como funciona", mensagem: "4" },
    { rotulo: "5 · Falar com o Robson", mensagem: "5" },
  ];
}
