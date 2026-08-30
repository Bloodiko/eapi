import type { Options } from "ky"
import type { Auth } from "./src/auth"
import type { RequestMethod } from "./src/types"

export type ApiEndpoint<T> = {
  endpoint: string,
  method: RequestMethod | string
  auth?: Auth,
  options?: Options
}

type ApiEndpointGroup = {
  [key: string]: ApiEndpoint | ApiEndpointGroup
}

type ApiBase = {
  [key: string]: ApiEndpointGroup
} & {
  _auth: Auth,
  _baseUrl: string
  _addApiEndpoint: (endpoint: ApiEndpoint) => void
}
