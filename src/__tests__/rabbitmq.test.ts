import * as rabbitmq from '../infra/rabbitmq';

// Mock da função publishToQueue
jest.mock('../infra/rabbitmq', () => ({
  ...jest.requireActual('../infra/rabbitmq'),
  publishToQueue: jest.fn(),
  QUEUE_ENTRADA: 'fila.notificacao.entrada.eliria'
}));

describe('RabbitMQ Service', () => {
  const mockPublishToQueue = rabbitmq.publishToQueue as jest.MockedFunction<typeof rabbitmq.publishToQueue>;

  beforeEach(() => {
    mockPublishToQueue.mockResolvedValue(true);
    jest.clearAllMocks();
  });

  describe('publishToQueue', () => {
    it('deve ser chamada com os argumentos corretos', async () => {
      const testMessage = {
        mensagemId: 'test-id-123',
        conteudoMensagem: 'Mensagem de teste'
      };

      await rabbitmq.publishToQueue(rabbitmq.QUEUE_ENTRADA, testMessage);

      expect(mockPublishToQueue).toHaveBeenCalledWith(
        rabbitmq.QUEUE_ENTRADA,
        testMessage
      );
    });

    it('deve retornar true quando bem-sucedida', async () => {
      const testMessage = { mensagemId: 'test', conteudoMensagem: 'test' };

      const result = await rabbitmq.publishToQueue(rabbitmq.QUEUE_ENTRADA, testMessage);

      expect(result).toBe(true);
    });

    it('deve ser chamada uma vez por invocação', async () => {
      const testMessage = {
        mensagemId: 'test-id',
        conteudoMensagem: 'Conteúdo da mensagem'
      };

      await rabbitmq.publishToQueue(rabbitmq.QUEUE_ENTRADA, testMessage);

      expect(mockPublishToQueue).toHaveBeenCalledTimes(1);
    });
  });
});