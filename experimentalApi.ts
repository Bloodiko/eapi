import type { ApiEndpoint } from "./experimentalTypes"
import type { Auth } from "./src/auth"

function createClient({
  baseURL,
  auth,
  routes
}: {
  baseURL: string,
  auth?: Auth,
  routes?: ApiEndpoint[]
}) {
  const client: ApiBase = {
    _auth: auth,
    _baseUrl: baseURL,
    _addApiEndpoint: (endpoint: ApiEndpoint) => {
      // Implementation for adding API endpoint
    },
    ...routes
  }

  return client
}
