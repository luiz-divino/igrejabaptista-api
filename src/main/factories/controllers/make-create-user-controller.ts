import { CreateUserService } from "@/data/services/user-service/create-user";
import { UserRepository } from "@/infra/repositories/user-repository";
import { CreateUserController } from "@/presentation/controllers/usercontroller/create-user-controller";

export function makeCreateUserController(): CreateUserController {
  const userrepository = new UserRepository();
  const service = new CreateUserService(userrepository);
  const controller = new CreateUserController(service);
  return controller;
}
