import { Server } from 'socket.io';

let io: Server;

export function initializeSocket(socketServer: Server): void {
  io = socketServer;
  
  io.on('connection', (socket) => {
    console.log('Cliente conectado:', socket.id);
    
    socket.on('disconnect', () => {
      console.log('Cliente desconectado:', socket.id);
    });
  });
}

export function emitStatusUpdate(mensagemId: string, status: string): void {
  if (io) {
    io.emit('statusUpdate', { mensagemId, status });
  }
}