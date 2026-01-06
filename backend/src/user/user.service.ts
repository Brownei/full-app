import { Injectable } from "@nestjs/common";
import { LoginUserInput } from "./dto/login-user.input";
import { SignUpUserInput } from "./dto/signup-user.input";
import { User } from "./entities/user.entity";

@Injectable()
export class UserService {
  async login(input: LoginUserInput): Promise<User> {
    const user: User = {
      id: 1,
      name: input.email,
      email: input.email,
    };
    return user;
  }

  async signUp(input: SignUpUserInput) {
    const user: User = {
      id: 1,
      name: input.name,
      email: input.email as string,
    };
    return user;
  }
}
