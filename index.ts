
import { Auth } from "./src/auth";
import { AuthTypes } from "./src/constants";
import { EAPI } from "./src/eapi";

const api = new EAPI(new URL("https://jsonplaceholder.typicode.com/"), new Auth("token", AuthTypes.BEARER));


type Todo = {
  id: number;
  title: string;
  completed: boolean;
  userId: number;
};

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
}

console.time("API Call");
await api.accessEndpoint<"/todos/:id", Todo>({ endpoint: "/todos/:id", routeParams: { id: "1" } }).then(response => {
  response.json().then(data => console.log(data.title)).catch(err => console.error(err));
  console.timeEnd("API Call");
});

await api.accessEndpoint<"/posts/:id",Post>({ endpoint: "/posts/:id", routeParams: { id: "1" }}, { method: "PATCH", body: { title: "Updated Title" } }).then(async response => {
  console.log(await response.json())
})
