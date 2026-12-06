import { IUserRepository } from "@/data/contracts/user-repository";
import { UserModel } from "@/data/models/user";

export class UserRepository implements IUserRepository {
  private database: UserModel[] = [];
  async save(user: UserModel): Promise<void> {
    this.database.push(user);
  }
  async findByEmail(email: string): Promise<UserModel | null> {
    const user = this.database.find((item) => item.email === email);
    return user || null;
  }
}
