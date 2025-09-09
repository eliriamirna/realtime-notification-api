import { WebSocketServer, WebSocket } from 'ws';

let wss: WebSocketServer;
const clients: Set<WebSocket> = new Set();

export function initializeNativeWebSocket(): void {
  wss = new WebSocketServer({ port: 3001 });
  
  wss.on('connection', (ws) => {
    console.log('Cliente WebSocket nativo conectado');
    clients.add(ws);
    
    ws.on('close', () => {
      console.log('Cliente WebSocket nativo desconectado');
      clients.delete(ws);
    });
  });
  
  console.log('WebSocket Server nativo rodando na porta 3001');
}

export function broadcastStatusUpdate(mensagemId: string, status: string): void {
  const message = JSON.stringify({ mensagemId, status });
  
  clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
  
  console.log(`Status broadcast via WebSocket nativo: ${mensagemId} - ${status}`);
}