export const rootPath = __dirname;

export function getRoutePath(path: string): string {
  return path
    .replace(rootPath, ".")
    .replaceAll(/\[(\w+)\]/g, ":$1")
    .replace(".ts", "")
    .replace(/\\/g, "/"); // windows urgh...
}
