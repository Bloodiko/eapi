
import { AuthTypes } from "./constants";
import type {AuthType} from "./types";

export class Auth {
  authType: AuthType;
  authValue: string;
  constructor(authString: string = "", authType: AuthType = AuthTypes.NONE) {
    this.authType = authType;
    this.authValue = authString;
  }
  static fromBearer(token: string) {
    return new Auth(token, AuthTypes.BEARER);
  }
  static fromBasic(username: string, password: string) {
    const token = btoa(`${username}:${password}`);
    return new Auth(token, AuthTypes.BASIC);
  }
  static fromNone() {
    return new Auth("", AuthTypes.NONE);
  }
}
