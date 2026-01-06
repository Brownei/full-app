import { LoginUserInput } from "./login-user.input";
import { InputType, Field, Int, PartialType } from "@nestjs/graphql";

@InputType()
export class SignUpUserInput extends PartialType(LoginUserInput) {
  @Field(() => String)
  name: string;
}
