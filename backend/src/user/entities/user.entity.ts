import { ObjectType, Field, Int } from "@nestjs/graphql";

@ObjectType()
export class User {
  @Field(() => Int, { description: "Primary Id" })
  id: number;

  @Field(() => String)
  name: string;

  @Field(() => String)
  email: string;
}
