import type { EAPI } from "../../src/eapi";
import { accessEndpoint } from "../../src/helper/functions";
import type { User } from "../types";

const apiPath = 'user/:id' as const;

async function getUser(id: string, baseUrl: string, ): Promise<User> {
  return await accessEndpoint<User, typeof apiPath>({
    endpoint: apiPath, 
    routeParams: { id },
    baseURL: baseUrl,
  },).then(res => res.json());
}
