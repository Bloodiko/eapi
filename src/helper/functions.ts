import ky, { type ResponsePromise, type Options } from "ky";
import { RequestMethods, MethodWithBody } from "../constants";
import type { AccessEndpointData, ExtractRouteParams } from "../types";
import { tryCatch } from "./tryCatch";

export function isOk(response: Response) {
    return response.status === 200;
  } 

export async function accessEndpoint<R extends string,T>(
  route: { endpoint: R; routeParams: ExtractRouteParams<R>; },
  data: AccessEndpointData = {method: RequestMethods.GET},
  authString: string|null = null,
  options?: Options,
): Promise<ResponsePromise<T>> {
  let url = route.endpoint;

  if (route.routeParams !== null) {
    for (const [key, value] of Object.entries(route.routeParams)) {
      url = url.replace(`:${key}`, value) as R;
    }
  }

  console.log(url);

  const headers = new Headers();

  if (authString !== null) {
    headers.append("Authorization", `${authString}`);
  }

  // catch all methods including custom methods 
  if (data.method in MethodWithBody || (typeof data.method === 'string' && data.body !== undefined)) {
    const { data: jsonData, error} = await tryCatch<string>(Promise.resolve(JSON.stringify(data.body)));
    
    if (!error) {
      return ky(url, {
        method: data.method,
        headers,
        json: jsonData,
        ...options,
      });
    }

    return ky(url, {
      method: data.method,
      body: data.body,
      headers,
      ...options,
    });

  }

  return ky(url, {
    method: data.method,
    headers,
    ...options,
  });
}
