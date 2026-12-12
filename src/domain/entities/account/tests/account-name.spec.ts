import { AccountName } from "../accoutName";

describe("Account Name validate", () => {
  test("Should throw an error if name is empty or invalid", () => {
    expect(() => new AccountName("")).toThrow("Invalid Name Field");
    expect(() => new AccountName("_")).toThrow("Invalid Name Field");
    expect(() => new AccountName("8nando")).toThrow("Invalid Name Field");
  });

  test("Should create a valid name", () => {
    const name = new AccountName("Luiz Fernando");
    expect(name.getValue()).toBe("Luiz Fernando");
    expect(name.getValue()).toBeDefined();
    expect(name.getValue()).toBeTruthy();
  });
});
