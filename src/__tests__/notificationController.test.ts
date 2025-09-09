import { Request, Response } from "express";
import { notificar } from "../controllers/notificationController";
import * as rabbitmq from "../infra/rabbitmq";
import * as messageService from "../services/messageService";

jest.mock("../infra/rabbitmq");
jest.mock("../services/messageService");
jest.mock("uuid", () => ({
  v4: () => "mocked-uuid-123",
}));

describe("NotificationController", () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let mockJson: jest.Mock;
  let mockStatus: jest.Mock;

  beforeEach(() => {
    mockJson = jest.fn();
    mockStatus = jest.fn().mockReturnValue({ json: mockJson });

    mockRequest = {
      body: {},
    };

    mockResponse = {
      status: mockStatus,
      json: mockJson,
    };

    (rabbitmq.publishToQueue as jest.Mock).mockResolvedValue(true);
    (messageService.setMessageStatus as jest.Mock).mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("notificar", () => {
    it("deve retornar 400 se conteudoMensagem estiver vazio", async () => {
      mockRequest.body = { conteudoMensagem: "" };

      await notificar(mockRequest as Request, mockResponse as Response);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({
        error: "Conteúdo da mensagem não pode ser vazio",
      });
    });

    it("deve publicar mensagem no RabbitMQ e retornar 202", async () => {
      mockRequest.body = {
        mensagemId: "test-id",
        conteudoMensagem: "Mensagem válida",
      };

      await notificar(mockRequest as Request, mockResponse as Response);

      expect(rabbitmq.publishToQueue).toHaveBeenCalledWith(
        rabbitmq.QUEUE_ENTRADA,
        {
          mensagemId: "test-id",
          conteudoMensagem: "Mensagem válida",
        }
      );

      expect(messageService.setMessageStatus).toHaveBeenCalledWith(
        "test-id",
        "RECEBIDO"
      );
      expect(mockStatus).toHaveBeenCalledWith(202);
      expect(mockJson).toHaveBeenCalledWith({
        mensagemId: "test-id",
        status: "Mensagem recebida e será processada assincronamente",
      });
    });

    it("deve gerar UUID se mensagemId não for fornecido", async () => {
      mockRequest.body = {
        conteudoMensagem: "Mensagem sem ID",
      };

      await notificar(mockRequest as Request, mockResponse as Response);

      expect(rabbitmq.publishToQueue).toHaveBeenCalledWith(
        rabbitmq.QUEUE_ENTRADA,
        {
          mensagemId: "mocked-uuid-123",
          conteudoMensagem: "Mensagem sem ID",
        }
      );
    });
  });
});
