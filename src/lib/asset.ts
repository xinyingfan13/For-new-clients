const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  if (!path.startsWith("/")) return path;

  const [pathname, query] = path.split("?");
  let nextPath = `${basePath}${pathname}`;

  if (!/\.[a-zA-Z0-9]+$/.test(pathname) && !nextPath.endsWith("/")) {
    nextPath += "/";
  }

  return query ? `${nextPath}?${query}` : nextPath;
}
