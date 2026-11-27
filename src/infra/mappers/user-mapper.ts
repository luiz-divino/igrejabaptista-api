import { User } from "@/domain/entities/user-entity/User";
import { UserMysqlRow } from "../contracts/IUser-mapper";

export class UserMapper {
  static toDomain(row: UserMysqlRow) {
    return User.restore(
      {
        name: row.name,
        email: row.email,
        phone: row.phone,
        password: row.password,
        role: row.role,
        managedById: row.managedById,
      },
      row.id,
    );
  }
  static toPersistence(user: User) {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      password: user.password,
      role: user.role,
      managedById: user.managedById,
    };
  }
  static toHTTP(user: User) {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      managedById: user.managedById,
    };
  }
}
