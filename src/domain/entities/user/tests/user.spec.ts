import { Role } from "../../../enums/Role";
import { UserProps } from "../../../types/User-types";
import { User } from "../User";

describe("User Entity", () => {
  const mockUser: UserProps = {
    id: "b195f587-8868-45d6-9e14-caef8e1bac74",
    name: "luiz fernando",
    phone: null,
    role: Role.ADMIN,
    managedById: null,
  };

  test("Should to return a new User(new Entity)", () => {
    const user = User.create(mockUser);
    expect(user).toBeInstanceOf(User);
    expect(user.id).toBeDefined();
    expect(user.role).toBe("ADMIN");
  });

  test("Should reconstruct user preserving exact database ID and state (reconstruct entity)", () => {
    const mockUser: UserProps = {
      name: "luiz fernando",
      phone: null,
      role: Role.ADMIN,
      managedById: null,
    };
    const userId = "b195f587-8868-45d6-9e14-caef8e1bac74";
    const rawDbUser = {
      name: "luiz fernando",
      phone: null,
      role: Role.ADMIN,
      managedById: null,
    };

    const user = User.create(mockUser, userId);
    const restoredUser = User.restore(rawDbUser, userId);
    expect(restoredUser).toBeInstanceOf(User);
    expect(restoredUser.id).toEqual(user.id);
  });

  test("Should to return an User with role property member", () => {
    const user = User.create(mockUser);
    expect(user).toBeInstanceOf(User);
    expect(user.id).toBeDefined();
    expect(user.role).toBe("ADMIN");
  });
});
