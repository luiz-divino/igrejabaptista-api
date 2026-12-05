import { IController } from "../contracts/createcontroller";
import { HttpRequest, HttpResponse } from "../contracts/http";
import { IUseCaseService } from "@/domain/usecases";
import { UserMapper } from "@/infra/mappers/user-mapper";
import { User } from "@/domain/entities/user-entity/User";

export class CreateUserController implements IController {
  constructor(private readonly createuserservice: IUseCaseService) {}

  async handle(req: HttpRequest): Promise<HttpResponse> {
    try {
      const { name, email, password, phone, role, managedById } = req.body;
      const user = await this.createuserservice.execute({
        name,
        email,
        password,
        phone: phone ?? null,
        role,
        managedById: managedById ?? null,
      });
      return {
        statusCode: 201,
        body: UserMapper.toHTTP(user as User),
      };
    } catch (error: any) {
      console.error(error);
      throw new Error();
    }
  }
}
