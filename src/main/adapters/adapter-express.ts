import { IController } from "@/presentation/controllers/contracts/createcontroller";
import {
  HttpRequest,
  HttpResponse,
} from "@/presentation/controllers/contracts/http";
import { Response, Request } from "express";

export const adapterRouteExpress = (controller: IController) => {
  return async (req: Request, res: Response): Promise<void> => {
    try {
      const httpRequest: HttpRequest = {
        body: req.body,
        params: req.params,
        query: req.query,
        headers: req.headers,
      };

      const httpResponse = await controller.handle(httpRequest);

      if (httpResponse.statusCode === 204) {
        res.status(204).send();
        return;
      }
      if (httpResponse.statusCode >= 200 && httpResponse.statusCode <= 299) {
        res.status(httpResponse.statusCode).json(httpResponse.body);
      } else {
        res.status(httpResponse.statusCode).json({
          error:
            httpResponse.body?.error ||
            httpResponse.body?.message ||
            httpResponse.body,
        });
      }
    } catch (error: unknown) {
      res.status(500).json({
        error: "server internal error",
      });
    }
  };
};
