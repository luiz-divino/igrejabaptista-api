import { IUseCaseService } from "@/domain/usecases";
import { test, expect, vi, type Mocked } from "vitest";
import { HttpRequest } from "../contracts/http";
import { Role } from "@/domain/enums/Role";
import { CreateUserController } from "./create-user-controller";
import { User } from "@/domain/entities/user-entity/User";

describe("CreateUserController", () => {
  let createServiceMock: Mocked<IUseCaseService>;

  beforeEach(() => {
    createServiceMock = {
      execute: vi.fn(),
    };
  });

  test("Should return a status 201 for user creaded", async () => {
    const fakeUser = User.restore(
      {
        name: "Luiz Fernando",
        email: "nando@gmail.com",
        password: "hashed_password",
        phone: null,
        role: Role.ADMIN,
        managedById: null,
      },
      "31013873-05eb-46a1-b95f-bee8227c14d0",
    );

    createServiceMock.execute.mockResolvedValue(fakeUser);

    const httpRequest: HttpRequest = {
      body: {
        name: "Luiz fernando",
        email: "nando@gmail.com",
        password: "hashed_password",
        phone: null,
        role: Role.ADMIN,
        managedById: null,
      },
    };

    const controller = new CreateUserController(createServiceMock);
    const httpResponse = await controller.handle(httpRequest);
    console.log(httpResponse.body);

    expect(httpResponse.statusCode).toBe(201);
    expect(createServiceMock.execute).toHaveBeenCalledWith(httpRequest.body);
    expect(httpResponse.body).toEqual({
      id: "31013873-05eb-46a1-b95f-bee8227c14d0",
      name: "Luiz Fernando",
      email: "nando@gmail.com",
      phone: null,
      role: Role.ADMIN,
      managedById: null,
    });
    expect(httpResponse.body).not.toHaveProperty("password");
  });
});
