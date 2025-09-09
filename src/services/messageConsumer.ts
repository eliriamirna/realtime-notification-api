import {
  connect,
  publishToQueue,
  QUEUE_ENTRADA,
  QUEUE_STATUS,
} from "../infra/rabbitmq";
import { setMessageStatus } from "./messageService";
import { emitStatusUpdate } from "./socketService";
import { MessagePayload, StatusMessage } from "../types/message";

export async function startConsumer(): Promise<void> {
  const channel = await connect();

  channel.consume(QUEUE_ENTRADA, async (msg) => {
    if (msg) {
      const { mensagemId, conteudoMensagem }: MessagePayload = JSON.parse(
        msg.content.toString()
      );

      // assíncrono (1-2 segundos)
      await new Promise((resolve) =>
        setTimeout(resolve, 1000 + Math.random() * 1000)
      );

      // 20% chance de falha
      const randomNum = Math.floor(Math.random() * 10) + 1;
      const status: StatusMessage["status"] =
        randomNum <= 2 ? "FALHA_PROCESSAMENTO" : "PROCESSADO_SUCESSO";

      setMessageStatus(mensagemId, status);

      // Emitir atualização via Socket.IO
      emitStatusUpdate(mensagemId, status);

      await publishToQueue(QUEUE_STATUS, {
        mensagemId,
        status,
      });

      channel.ack(msg);
    }
  });
}
