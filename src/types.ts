import type { BodyInit } from "bun";
import { AuthTypes, DebugLevels, RequestMethods } from "./constants"

export type AuthType = (typeof AuthTypes)[keyof typeof AuthTypes];
export type RequestMethod = (typeof RequestMethods)[keyof typeof RequestMethods];

export type ExtractRouteParams<T> = T extends `${string}:${infer Param}/${infer Rest}`
      ? { [K in Param]: string } & ExtractRouteParams<Rest>
      : T extends `${string}:${infer Param}`
        ? { [K in Param]: string }
        : T extends `${string}*`
          ? {}
          : null;

export type MethodWithBody = Extract<RequestMethod, "POST" | "PUT" | "PATCH" | "DELETE" | "QUERY">;
export type MethodWithoutBody = Exclude<RequestMethod, MethodWithBody>;

export type AccessEndpointData<T> = {
  method: MethodWithBody;
  body?: Partial<T> | BodyInit;
} | {
  method: MethodWithoutBody;
  body?: never;
} | {
  method: string,
  body?: Partial<T> | BodyInit;
};

export type DebugLevels = (typeof DebugLevels)[keyof typeof DebugLevels];
