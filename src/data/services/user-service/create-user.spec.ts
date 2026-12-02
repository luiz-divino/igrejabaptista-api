import { test, expect, vi, type Mocked } from "vitest";
import { IUserRepository } from "@/data/contracts/user-repository";
import { User } from "@/domain/entities/user-entity/User";
import { Role } from "@/domain/enums/Role";
import { CreateUserService } from "./create-user";
import { IHashPassword } from "@/data/contracts/IHash-password";

test("Should to return a throw if user already exists", async () => {
  const userMockServiceRepository: Mocked<IUserRepository> = {
    save: vi.fn(),
    findByEmail: vi.fn(),
  };
  const hashCryptography: Mocked<IHashPassword> = {
    hashpassword: vi.fn(),
    comparepassword: vi.fn(),
  };
  const userService = new CreateUserService(
    userMockServiceRepository,
    hashCryptography,
  );

  const userRestored = User.restore(
    {
      name: "luiz fernando",
      email: "nando@gmail.com",
      password: "123456",
      phone: null,
      role: Role.ADMIN,
      managedById: null,
    },
    "31013873-05eb-46a1-b95f-bee8227c14d0",
  );

  userMockServiceRepository.findByEmail.mockResolvedValue(userRestored);
  await expect(
    userService.execute({
      name: "luiz fernando",
      email: "nando@gmail.com",
      password: "123456",
      phone: null,
      role: Role.ADMIN,
      managedById: null,
    }),
  ).rejects.toThrow();
  expect(userMockServiceRepository.findByEmail).toHaveBeenCalledWith(
    "nando@gmail.com",
  );
  expect(userMockServiceRepository.save).not.toHaveBeenCalled();
});

test("Should create and return a new user", async () => {
  const userMockServiceRepository: Mocked<IUserRepository> = {
    save: vi.fn(),
    findByEmail: vi.fn(),
  };
  const hashCryptography: Mocked<IHashPassword> = {
    hashpassword: vi.fn(),
    comparepassword: vi.fn(),
  };

  const userService = new CreateUserService(
    userMockServiceRepository,
    hashCryptography,
  );
  userMockServiceRepository.findByEmail.mockResolvedValue(null);
  const passwordHashed = await hashCryptography.hashpassword("123456");
  const newUser = await userService.execute({
    name: "luiz fernando",
    email: "nando@gmail.com",
    password: passwordHashed,
    phone: null,
    role: Role.ADMIN,
    managedById: null,
  });
  console.log(newUser);
  expect(newUser).toBeDefined();
  expect(newUser?.name).toBe("luiz fernando");
  expect(newUser?.role).toBe("ADMIN");
  expect(userMockServiceRepository.save).toHaveBeenCalled();
  expect(userMockServiceRepository.save).toHaveBeenCalledTimes(1);
  expect(userMockServiceRepository.findByEmail).toHaveBeenCalledWith(
    "nando@gmail.com",
  );
});
