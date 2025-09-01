export const AuthTypes = {
  BEARER: "Bearer",
  BASIC: "Basic",
  CUSTOM: "",
  NONE: "None"
} as const;

export const RequestMethods = {
  GET: "GET",
  POST: "POST",
  PUT: "PUT",
  PATCH: "PATCH",
  DELETE: "DELETE",
  HEAD: "HEAD",
  OPTIONS: "OPTIONS",
  QUERY: "QUERY"
} as const;

export const MethodWithBody = {
  POST: RequestMethods.POST,
  PUT: RequestMethods.PUT,
  PATCH: RequestMethods.PATCH,
  DELETE: RequestMethods.DELETE,
  QUERY: RequestMethods.QUERY
} as const;

export const MethodWithoutBody = {
  GET: RequestMethods.GET,
  HEAD: RequestMethods.HEAD,
  OPTIONS: RequestMethods.OPTIONS
} as const;
