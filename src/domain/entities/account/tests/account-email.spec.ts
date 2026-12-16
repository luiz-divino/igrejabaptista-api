import { AccoutEmail } from "../accoutEmail";

describe("Account Email Validate", () => {
  test("Should throw an error if email is empty or invalid", () => {
    expect(() => new AccoutEmail("")).toThrow("Invalid Email");
    expect(() => new AccoutEmail("gmail.com")).toThrow("Invalid Email");
  });
  test("Should create a valid email", () => {
    const email = new AccoutEmail("nando@gmail.com");
    expect(email.getValue()).toBe("nando@gmail.com");
    expect(email).toBeTruthy();
    expect(email).toBeDefined();
  });
});
