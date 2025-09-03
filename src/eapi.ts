import { Auth } from "./auth";
import { type Options, type ResponsePromise } from "ky";
import type { AccessEndpointData, ExtractRouteParams } from "./types";
import { AuthTypes, RequestMethods } from "./constants";
import { accessEndpoint } from "./helper/functions";


export class EAPI {
  baseUrl: URL;
  auth: Auth;

  constructor(baseUrl: URL, auth: Auth = new Auth()) {
    this.baseUrl = baseUrl.pathname.endsWith("/") ? new URL(baseUrl.href.slice(0, -1)) : baseUrl;
    this.auth = auth;
  }

  setAuth(auth: Auth) {
    this.auth = auth;
  }

  accessEndpoint<R extends string, T>(
    route: { endpoint: R; routeParams: ExtractRouteParams<R>; },
    data: AccessEndpointData<T> = { method: RequestMethods.GET },
    options?: Options,
  ): Promise<ResponsePromise<T>> {
    const authAddSpace = this.auth.authType !== AuthTypes.CUSTOM ? ' ' : '';
    const authString = this.auth.authType === AuthTypes.NONE ? null : `${this.auth.authType}${authAddSpace}${this.auth.authValue}`

    const endpoint = new URL(route.endpoint, this.baseUrl).href as R;

    return accessEndpoint<R,T>({
      endpoint,
      routeParams: route.routeParams
    }, data, authString, options);
  }

}
