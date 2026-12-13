import { AccountProps } from "@/domain/types/Accout-types";
import { Account } from "..";

describe("Account Entity", () => {
  const mockAccount: AccountProps = {
    name: "Luiz Fernando",
    email: "testando@gmail.com",
    password: "123456",
    phone: "99999999999",
  };
  test("Should to return a new Account instance", () => {
    const account = Account.create(mockAccount);
    expect(account).toBeInstanceOf(Account);
    expect(account.getId()).toBeDefined();
    expect(account.getName().getValue()).toBe(mockAccount.name);
    expect(account.getEmail().getValue()).toBe(mockAccount.email);
    expect(account.getTel()).toBe(mockAccount.phone);
  });
  test("Should reconstruct account preserving exact database ID and state", () => {
    const account = Account.create(mockAccount, "ABC123");
    const accountRestored = Account.restore(mockAccount, "ABC123");
    expect(accountRestored).toBeInstanceOf(Account);
    expect(accountRestored.getId()).toBe(account.getId());
    expect(accountRestored.getEmail().getValue()).toBe(
      account.getEmail().getValue(),
    );
    expect(accountRestored.getName().getValue()).toBe(
      account.getName().getValue(),
    );
    expect(accountRestored.getTel()).toBe(account.getTel());
  });
});
