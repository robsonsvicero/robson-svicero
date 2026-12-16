import { useEffect, useRef, useState } from "react";
import { BellRing, CheckCircle2, RotateCcw, ShieldCheck, Star } from "lucide-react";

/**
 * Simulação do fluxo de pedir avaliação no Google.
 *
 * Roda 100% no navegador, sem enviar WhatsApp, sem guardar dados e sem
 * pedir avaliação de verdade a quem está visitando o site. O botão de
 * avaliação é apenas ilustrativo: na automação real, ele abre a página
 * de avaliação do negócio atendido. O convite é o mesmo para todo
 * cliente, com caminho aberto para responder se algo deu errado —
 * nada de filtrar por nota antes de enviar para o Google.
 */

const MENSAGEM_PEDIDO =
  "Olá, Ana! Obrigado pelo atendimento de hoje. Você pode avaliar esse atendimento no Google pelo botão abaixo. Se algo não saiu como esperado, responda esta mensagem para a gente resolver.";

const MENSAGEM_LEMBRETE =
  "Olá, Ana! Passando só para lembrar: se puder, sua avaliação no Google ajuda quem está procurando esse serviço aqui na região. É rapidinho pelo botão abaixo. E se algo não saiu como esperado, responda aqui mesmo.";

export default function AvaliacaoDemo() {
  const [pedidoEnviado, setPedidoEnviado] = useState(false);
  const [tentativaRepetida, setTentativaRepetida] = useState(false);
  const [lembreteEnviado, setLembreteEnviado] = useState(false);
  const [tentativaLembrete, setTentativaLembrete] = useState(false);
  const [problemaRespondido, setProblemaRespondido] = useState(false);
  const [cliqueAvaliacao, setCliqueAvaliacao] = useState(false);
  const logRef = useRef(null);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [
    pedidoEnviado,
    tentativaRepetida,
    lembreteEnviado,
    tentativaLembrete,
    problemaRespondido,
    cliqueAvaliacao,
  ]);

  function recomecar() {
    setPedidoEnviado(false);
    setTentativaRepetida(false);
    setLembreteEnviado(false);
    setTentativaLembrete(false);
    setProblemaRespondido(false);
    setCliqueAvaliacao(false);
  }

  return (
    <div className="avaliacao-demo">
      <div className="avaliacao-demo-cabecalho">
        <span className="avaliacao-demo-selo">Simulação</span>
        <div className="avaliacao-demo-cabecalho-linha">
          <span className="avaliacao-demo-icone" aria-hidden="true">
            <Star size={20} />
          </span>
          <div className="avaliacao-demo-identidade">
            <strong>Seu negócio</strong>
            <span>Pedido de avaliação no WhatsApp</span>
          </div>
          <button
            type="button"
            className="avaliacao-demo-recomecar"
            onClick={recomecar}
            aria-label="Recomeçar a simulação"
            title="Recomeçar a simulação"
          >
            <RotateCcw size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className="avaliacao-demo-log"
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label="Simulação do pedido de avaliação"
      >
        <p className="avaliacao-demo-sistema">
          Atendimento da Ana concluído. A automação pode enviar o pedido de
          avaliação agora.
        </p>

        {pedidoEnviado && (
          <div className="avaliacao-demo-balao avaliacao-demo-balao--negocio">
            <p>{MENSAGEM_PEDIDO}</p>
            <button
              type="button"
              className="avaliacao-demo-botao-google"
              onClick={() => setCliqueAvaliacao(true)}
            >
              <Star size={15} aria-hidden="true" />
              Avaliar no Google
            </button>
          </div>
        )}

        {cliqueAvaliacao && (
          <p className="avaliacao-demo-sistema">
            Na automação real, esse botão abre a página de avaliação do seu
            negócio. Aqui é só simulação: nenhuma avaliação é pedida a você.
          </p>
        )}

        {tentativaRepetida && (
          <p className="avaliacao-demo-sistema avaliacao-demo-sistema--trava">
            Pedido já registrado para a Ana. A automação não envia de novo.
          </p>
        )}

        {lembreteEnviado && (
          <>
            <p className="avaliacao-demo-sistema">Três dias depois, sem resposta…</p>
            <div className="avaliacao-demo-balao avaliacao-demo-balao--negocio">
              <p>{MENSAGEM_LEMBRETE}</p>
              <button
                type="button"
                className="avaliacao-demo-botao-google"
                onClick={() => setCliqueAvaliacao(true)}
              >
                <Star size={15} aria-hidden="true" />
                Avaliar no Google
              </button>
            </div>
          </>
        )}

        {tentativaLembrete && (
          <p className="avaliacao-demo-sistema avaliacao-demo-sistema--trava">
            O lembrete já foi enviado uma vez. Depois disso, a automação para
            de pedir.
          </p>
        )}

        {problemaRespondido && (
          <>
            <div className="avaliacao-demo-balao avaliacao-demo-balao--cliente">
              <p>Não saiu como esperado.</p>
            </div>
            <div className="avaliacao-demo-balao avaliacao-demo-balao--negocio">
              <p>
                Obrigado por avisar, Ana. Vou chamar uma pessoa da equipe para
                resolver com você por aqui.
              </p>
            </div>
            <p className="avaliacao-demo-sistema">
              O convite é o mesmo para todo cliente, sem filtro por nota. Quem
              teve problema fala direto com a empresa, na mesma conversa.
            </p>
          </>
        )}
      </div>

      <div className="avaliacao-demo-acoes" aria-label="Ações da simulação">
        {!pedidoEnviado && (
          <button
            type="button"
            className="avaliacao-demo-acao avaliacao-demo-acao--principal"
            onClick={() => setPedidoEnviado(true)}
          >
            Simular atendimento concluído
          </button>
        )}

        {pedidoEnviado && !tentativaRepetida && (
          <button
            type="button"
            className="avaliacao-demo-acao"
            onClick={() => setTentativaRepetida(true)}
          >
            Tentar enviar de novo
          </button>
        )}

        {pedidoEnviado && !lembreteEnviado && (
          <button
            type="button"
            className="avaliacao-demo-acao"
            onClick={() => setLembreteEnviado(true)}
          >
            Simular 3 dias depois
          </button>
        )}

        {lembreteEnviado && !tentativaLembrete && (
          <button
            type="button"
            className="avaliacao-demo-acao"
            onClick={() => setTentativaLembrete(true)}
          >
            Tentar lembrar de novo
          </button>
        )}

        {pedidoEnviado && !problemaRespondido && (
          <button
            type="button"
            className="avaliacao-demo-acao"
            onClick={() => setProblemaRespondido(true)}
          >
            Algo deu errado
          </button>
        )}
      </div>

      <ul className="avaliacao-demo-status" aria-label="Registro da simulação">
        <li>
          <CheckCircle2 size={16} aria-hidden="true" />
          <span>
            <strong>Registro:</strong>{" "}
            {pedidoEnviado
              ? "Ana • atendimento • pedido enviado"
              : "aguardando o atendimento concluir"}
          </span>
        </li>
        <li>
          <ShieldCheck size={16} aria-hidden="true" />
          <span>
            <strong>Anti-repetição:</strong>{" "}
            {pedidoEnviado ? "ativa para este telefone" : "ativa após o pedido"}
          </span>
        </li>
        <li>
          <BellRing size={16} aria-hidden="true" />
          <span>
            <strong>Lembrete:</strong>{" "}
            {lembreteEnviado ? "enviado uma única vez" : "ainda não enviado"}
          </span>
        </li>
      </ul>
    </div>
  );
}
