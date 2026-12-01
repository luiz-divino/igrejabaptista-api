import { IHashPassword } from "@/data/contracts/IHash-password";
import * as bcrypt from "bcrypt";

export class BcryptAdapter implements IHashPassword {
  async hashpassword(password: string): Promise<string> {
    const hash = await bcrypt.hash(password, 8);
    return hash;
  }

  async comparepassword(hash: string, password: string): Promise<boolean> {
    const hashcompared = await bcrypt.compare(hash, password);
    return hashcompared;
  }
}
