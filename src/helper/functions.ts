import ky, { type ResponsePromise, type Options } from "ky";
import { RequestMethods, MethodWithBody, DebugLevels } from "../constants";
import type { AccessEndpointData, ExtractRouteParams } from "../types";
import { tryCatch } from "./tryCatch";
import type { BodyInit } from "bun";
import { logger } from "./log";

export function isOk(response: Response) {
    return response.status === 200;
  } 

function responseDebug(kyResponsePromise: ResponsePromise) {
  return kyResponsePromise.then(response => {
    logger(DebugLevels.INFO, `Received response from ${response.url}: ${response.status}`);
    return response;
  }).catch(error => {
    logger(DebugLevels.ERROR, `Error occurred while accessing: ${error}`);
    throw error;
  });
}

export async function accessEndpoint<T,R extends string>(
  route: { endpoint: R; routeParams: ExtractRouteParams<R>; baseURL: string },
  data: AccessEndpointData<T> = {method: RequestMethods.GET},
  authString: string|null = null,
  options?: Options,
): Promise<ResponsePromise<T>> {
  let url = route.endpoint;

  if (route.routeParams !== null) {
    for (const [key, value] of Object.entries(route.routeParams)) {
      url = url.replace(`:${key}`, value) as R;
    }
  }

  logger(DebugLevels.INFO, `Accessing endpoint: ${url}`);

  const headers = new Headers();

  if (authString !== null) {
    headers.append("Authorization", `${authString}`);
  }

  // catch all methods including custom methods 
  if (data.method in MethodWithBody || data.body !== undefined) {
    const { data: jsonData, error } = await tryCatch<string>(Promise.resolve(JSON.stringify(data.body)));

    
    if (!error) {
      logger(DebugLevels.DEBUG, `Sending request with json body: ${jsonData}`);
      return responseDebug(ky(url, {
        method: data.method,
        headers,
        json: data.body,
        ...options,
      }));
    }

    logger(DebugLevels.DEBUG, `Passing body to default body for ky`);

    // if data is not an json, assume its a proper BodyInit representation. 
    const body = data.body as BodyInit;
    return responseDebug(ky(url, {
      method: data.method,
      body,
      headers,
      ...options,
    }));

  }

  logger(DebugLevels.DEBUG, `Sending request without body`);
  return responseDebug(ky(url, {
    method: data.method,
    headers,
    ...options,
  }));
}
