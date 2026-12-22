import type { Route } from "./+types/dotmd";
import { pages } from "./markdown.server";

export async function loader({ pattern }: Route.LoaderArgs) {
  if (!Object.hasOwn(pages, pattern)) throw new Response("Not Found", { status: 404 });
  const content = await pages[pattern as keyof typeof pages]?.();
  if (!content) throw new Response("Not Found", { status: 404 });

  return new Response(content, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
    },
  });
}