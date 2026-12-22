import { index, revision } from "~/data/engineSkills.json";

export function loader({ params }: { params: { name?: string } }) {
  const { name } = params;
  if (!name) return Response.json(index);
  // The archive stays in its own repository, including relative references.
  // Only redirect names with a published digest, never an arbitrary path.
  if (!index.skills.some(skill => skill.name === name)) {
    throw new Response("Unknown skill", { status: 404 });
  }
  return Response.redirect(
    "https://raw.githubusercontent.com/blazium-games/blazium-skills/" + revision + "/skills/" + name + "/SKILL.md",
    302,
  );
}
