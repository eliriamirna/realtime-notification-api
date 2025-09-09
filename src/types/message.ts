export interface NotificationRequest {
  mensagemId?: string;
  conteudoMensagem: string;
}

export interface MessagePayload {
  mensagemId: string;
  conteudoMensagem: string;
}

export interface StatusMessage {
  mensagemId: string;
  status: 'RECEBIDO' | 'PROCESSADO_SUCESSO' | 'FALHA_PROCESSAMENTO';
}

export interface NotificationResponse {
  mensagemId: string;
  status: string;
}