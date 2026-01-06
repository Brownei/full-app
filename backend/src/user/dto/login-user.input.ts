import { InputType, Field } from "@nestjs/graphql";
w;

@InputType()
export class LoginUserInput {
  @Field(() => String)
  email: string;

  @Field(() => String)
  password: string;
}
