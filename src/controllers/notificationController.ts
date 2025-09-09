import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { publishToQueue, QUEUE_ENTRADA } from '../infra/rabbitmq';
import { setMessageStatus } from '../services/messageService';
import { NotificationRequest, NotificationResponse } from '../types/message';

export async function notificar(req: Request<{}, NotificationResponse, NotificationRequest>, res: Response<NotificationResponse>): Promise<void> {
  const { mensagemId, conteudoMensagem } = req.body;

  if (!conteudoMensagem || conteudoMensagem.trim() === '') {
    res.status(400).json({ error: 'Conteúdo da mensagem não pode ser vazio' } as any);
    return;
  }

  const messageId = mensagemId || uuidv4();
  
  try {
    await publishToQueue(QUEUE_ENTRADA, {
      mensagemId: messageId,
      conteudoMensagem
    });

    setMessageStatus(messageId, 'RECEBIDO');

    res.status(202).json({
      mensagemId: messageId,
      status: 'Mensagem recebida e será processada assincronamente'
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao processar mensagem' } as any);
  }
}