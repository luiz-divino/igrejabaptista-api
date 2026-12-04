import { CreateUserService } from "@/data/services/user-service/create-user";
import { BcryptAdapter } from "@/infra/cryptography/adapter-bcrypt";
import { UserRepository } from "@/infra/repositories/user-repository";
import { CreateUserController } from "@/presentation/controllers/usercontroller/create-user-controller";

export function makeCreateUserController(): CreateUserController {
  const userrepository = new UserRepository();
  const bcryptAdapter = new BcryptAdapter();
  const service = new CreateUserService(userrepository, bcryptAdapter);
  const controller = new CreateUserController(service);
  return controller;
}
