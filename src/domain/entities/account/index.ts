import { AccountProps } from "@/domain/types/Accout-types";
import { randomUUID } from "crypto";
import { AccountName } from "./accoutName";
import { AccoutEmail } from "./accoutEmail";

export class Account {
  private readonly id: string;
  private name: AccountName;
  private email: AccoutEmail;
  private telefone: string;
  private password: string;
  private constructor(props: AccountProps, id?: string) {
    this.id = props.id ?? randomUUID();
    this.name = new AccountName(props.name);
    this.email = new AccoutEmail(props.email);
    this.telefone = props.telefone ?? "";
    this.password = props.password;
  }

  static create(props: AccountProps, id?: string): Account {
    return new Account({ ...props }, id);
  }
}
