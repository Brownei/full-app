/*
 * -------------------------------------------------------
 * THIS FILE WAS AUTOMATICALLY GENERATED (DO NOT MODIFY)
 * -------------------------------------------------------
 */

/* tslint:disable */
/* eslint-disable */

export class LoginUser {
  email: string;
  password: string;
}

export class SignUpUser {
  name: string;
  email: string;
  password: string;
}

export class User {
  id: string;
  title: string;
  text: string;
  isPublished: boolean;
}

export class ReturnUser {
  id: string;
  name: string;
  email: string;
}

export abstract class IMutation {
  abstract login(input: LoginUser): ReturnUser | Promise<ReturnUser>;

  abstract signUp(input: SignUpUser): ReturnUser | Promise<ReturnUser>;
}

type Nullable<T> = T | null;
