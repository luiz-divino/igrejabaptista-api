import { test, expect, vi, type Mocked } from "vitest";
import { IUserRepository } from "@/data/contracts/user-repository";
import { Role } from "@/domain/enums/Role";
import { CreateUserService } from "./create-user";

test("Should create and return a new user", async () => {
  const userMockServiceRepository: Mocked<IUserRepository> = {
    save: vi.fn(),
    findByEmail: vi.fn(),
  };

  const userService = new CreateUserService(userMockServiceRepository);
  const newUser = await userService.execute({
    name: "luiz fernando",
    phone: null,
    role: Role.ADMIN,
    managedById: null,
  });

  expect(newUser).toBeDefined();
  expect(newUser?.name).toBe("luiz fernando");
  expect(newUser?.role).toBe("ADMIN");
  expect(userMockServiceRepository.save).toHaveBeenCalled();
  expect(userMockServiceRepository.save).toHaveBeenCalledTimes(1);
});
