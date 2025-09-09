import { StatusMessage } from "../types/message";

// em memória
const messageStatus = new Map<string, StatusMessage["status"]>();

export function setMessageStatus(
  messageId: string,
  status: StatusMessage["status"]
): void {
  messageStatus.set(messageId, status);
}

export function getMessageStatus(
  messageId: string
): StatusMessage["status"] | undefined {
  return messageStatus.get(messageId);
}
