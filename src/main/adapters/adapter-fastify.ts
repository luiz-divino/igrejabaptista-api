import { IController } from "@/presentation/controllers/contracts/createcontroller";
import { FastifyRequest, FastifyReply } from "fastify";
import { HttpRequest } from "@/presentation/controllers/contracts/http";

export const adapterRouteFastify = (controller: IController) => {
  return async (req: FastifyRequest, res: FastifyReply): Promise<void> => {
    try {
      const httpRequest: HttpRequest = {
        body: req.body,
        headers: req.headers,
        params: req.params,
        query: req.query,
      };

      const httpResponse = await controller.handle(httpRequest);

      if (httpResponse.statusCode === 204) {
        return res.status(204).send();
      }
      if (httpResponse.statusCode >= 200 && httpResponse.statusCode <= 299) {
        return res.status(httpResponse.statusCode).send(httpResponse.body);
      }
      return res.status(httpResponse.statusCode).send({
        error:
          httpResponse.body?.error ||
          httpResponse.body?.message ||
          httpResponse.body,
      });
    } catch (error: unknown) {
      return res.status(500).send({
        error: "Internal server error",
      });
    }
  };
};
