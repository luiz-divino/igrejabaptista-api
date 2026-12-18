import { IAccountRepository } from "@/data/contracts/account-repository";
import { Mocked } from "vitest";
import { ITokenGenerator } from "@/data/contracts/cryptography/generate_token";
import { IHashPassword } from "@/data/contracts/hash_password";
import { Account } from "@/domain/entities/account";
import { AuthUserService } from "../auth-account";
import { UserVerificationError } from "@/domain/errors/verification";

describe("AuthAccount", () => {
  const authAccountMockRepository: Mocked<IAccountRepository> = {
    save: vi.fn(),
    findByEmail: vi.fn(),
  };
  const jwtGenerator: Mocked<ITokenGenerator> = {
    generate: vi.fn(),
  };
  const hash: Mocked<IHashPassword> = {
    comparepassword: vi.fn(),
    hashpassword: vi.fn(),
  };

  const sut = new AuthUserService(
    authAccountMockRepository,
    hash,
    jwtGenerator,
  );

  test("Should return an access token and account on valid credentials", async () => {
    const fakeAccount = Account.create({
      name: "Luiz Fernando",
      email: "nando@gmail.com",
      password: "hashed_password_123",
      phone: "99999999999",
    });
    authAccountMockRepository.findByEmail.mockResolvedValue(fakeAccount);
    hash.comparepassword.mockResolvedValue(true);
    jwtGenerator.generate.mockResolvedValue("JWT_TOKEN");
    const login = await sut.execute("nando@gmail.com", "123456");
    expect(login.token).toBe("JWT_TOKEN");
    expect(login.account.getEmail().getValue()).toBe("nando@gmail.com");
    expect(authAccountMockRepository.findByEmail).toHaveBeenCalledWith(
      "nando@gmail.com",
    );
    expect(hash.comparepassword).toHaveBeenCalledWith(
      "hashed_password_123",
      "123456",
    );
    expect(hash.comparepassword).toHaveBeenCalledTimes(1);
    expect(authAccountMockRepository.findByEmail).toHaveBeenCalledTimes(1);
  });

  test("Should throw UserVerificationError if account is not found", async () => {
    const fakeAccount = Account.create({
      name: "Luiz Fernando",
      email: "nando@gmail.com",
      password: "hashed_password_123",
      phone: "99999999999",
    });
    authAccountMockRepository.findByEmail.mockResolvedValue(null);
    await expect(
      sut.execute(fakeAccount.getEmail().getValue(), "hashed_password_123"),
    ).rejects.toThrow(UserVerificationError);
    expect(hash.comparepassword).not.toHaveBeenCalled();
  });
  test("Should throw UserVerificationError if password does not match", async () => {
    const fakeAccount = Account.create({
      name: "Luiz Fernando",
      email: "nando@gmail.com",
      password: "hashed_password_123",
      phone: "99999999999",
    });
    authAccountMockRepository.findByEmail.mockResolvedValue(fakeAccount);
    hash.comparepassword.mockResolvedValue(false);
    await expect(
      sut.execute("nando@gmail.com", "hashed_password_122"),
    ).rejects.toThrow(UserVerificationError);
    expect(jwtGenerator.generate).not.toHaveBeenCalled();
  });
});
