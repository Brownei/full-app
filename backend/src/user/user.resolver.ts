import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { UserService } from './user.service';
import { User } from './entities/user.entity';
import { LoginUserInput } from "./dto/login-user.input";
import { SignUpUserInput } from "./dto/signup-user.input";


@Resolver(() => User)
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @Mutation(() => User)
  async signUp(@Args('signUpInput') args: SignUpUserInput): Promise<User> {
    return await this.userService.signUp(args);
  }

  @Mutation(() => User)
  async updateUser(@Args('loginInput') args: LoginUserInput): Promise<User> {
    return await this.userService.login(args);
  }
}
