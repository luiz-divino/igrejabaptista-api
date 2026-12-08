import { ValidateFieldError } from "@/domain/errors/validatefield";

export class AccoutEmail {
  constructor(private value: string) {
    if (!this.validadeEmail(value)) {
      throw new ValidateFieldError("Invalid Email");
    }
  }

  private validadeEmail(value: string) {
    if (!value) return false;
    if (!value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) return false;
    return true;
  }

  public getValue(): string {
    return this.value;
  }
}
