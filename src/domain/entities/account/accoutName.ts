import { ValidateFieldError } from "@/domain/errors/validatefield";

export class AccountName {
  constructor(private value: string) {
    if (!this.validateUserName(value)) {
      throw new ValidateFieldError("Invalid Name Field");
    }
  }

  private validateUserName(name: string) {
    if (!name) return false;
    if (!name.match(/^.+\s.+$/)) return false;
    return true;
  }

  public getValue(): string {
    return this.value;
  }
}
