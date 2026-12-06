import { AccountProps } from "@/domain/types/Accout-types";
import { randomUUID } from "crypto";

export class Account {
  private readonly id: string;
  private name: string;
  private email: string;
  private telefone: string;
  private password: string;
  private constructor(props: AccountProps, id?: string) {
    this.id = props.id ?? randomUUID();
    this.name = props.name;
    this.email = props.email;
    this.telefone = props.telefone ?? "";
    this.password = props.password;
  }

  static create(props: AccountProps, id?: string): Account {
    return new Account({ ...props }, id);
  }
}
