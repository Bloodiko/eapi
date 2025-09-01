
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

console.time("API Call");
api.accessEndpoint<"/todos/:id", Todo>({ endpoint: "/todos/:id", routeParams: { id: "1" } }).then(response => {
  console.log(response);
  response.json().then(data => console.log(data.title)).catch(err => console.error(err));
  console.timeEnd("API Call");
});
