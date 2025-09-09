# API - Sistema de Notificações

Backend Node.js com Express, Socket.IO e RabbitMQ para processamento de notificações em tempo real.

## Pré-requisitos

- Node.js 18+
- Docker

## Configuração

### 1. RabbitMQ (Docker)
```bash
docker run -d --name rabbitmq -p 5672:5672 -p 15672:15672 -e RABBITMQ_DEFAULT_USER=eliria -e RABBITMQ_DEFAULT_PASS=eliria rabbitmq:3-management
```

### 2. Instalar dependências
```bash
npm install
```

### 3. Executar aplicação
```bash
# Desenvolvimento
npm run dev

# Produção
npm start
```

## Endpoints

- **POST** `/api/notificar` - Enviar notificação
    - Body: `{ "mensagemId": uuid, "conteudoMensagem": string }`

## Testes

```bash
npm test
```

## Tecnologias

- Node.js + Express
- Socket.IO (WebSocket)
- RabbitMQ (Filas)
- TypeScript
- Jest (Testes)

## Servidor

- **Porta:** 3000
- **WebSocket:** Socket.IO na mesma porta
- **RabbitMQ:** localhost:5672
- **Painel RabbitMQ:** http://localhost:15672 (eliria/eliria)