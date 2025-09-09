import * as amqp from "amqplib";

const RABBITMQ_URL = "amqp://eliria:eliria@localhost:5672";
export const QUEUE_ENTRADA = "fila.notificacao.entrada.eliria";
export const QUEUE_STATUS = "fila.notificacao.status.eliria";

let connection: amqp.ChannelModel | null = null;
let channel: amqp.Channel | null = null;

export async function connect(): Promise<amqp.Channel> {
  try {
    if (!channel) {
      connection = await amqp.connect(RABBITMQ_URL);
      channel = await (connection as any).createChannel();

      if (!channel) {
        throw new Error("Failed to create channel");
      }

      await channel.assertQueue(QUEUE_ENTRADA, { durable: true });
      await channel.assertQueue(QUEUE_STATUS, { durable: true });
      
      console.log('Conectado ao RabbitMQ');
    }
    return channel as amqp.Channel;
  } catch (error) {
    console.error('Erro ao conectar RabbitMQ:', error);
    connection = null;
    channel = null;
    throw error;
  }
}

export async function publishToQueue(
  queue: string,
  message: any
): Promise<boolean> {
  try {
    const ch = await connect();
    return ch.sendToQueue(queue, Buffer.from(JSON.stringify(message)), {
      persistent: true,
    });
  } catch (error) {
    console.error('Erro ao publicar mensagem:', error);
    return false;
  }
}
