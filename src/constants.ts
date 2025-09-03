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

export const DebugLevels = {
  OFF: { text: "off", value: 0 },
  ERROR: { text: "error", value: 1 },
  WARN: { text: "warn", value: 2 },
  INFO: { text: "info", value: 3 },
  DEBUG: { text: "debug", value: 4 },
} as const;