import { runPublicSearch } from "@/lib/public-search";

export async function GET(request: Request) {
  try {
    return Response.json(await runPublicSearch(request));
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to search listings.";
    return Response.json({ error: message }, { status: 500 });
  }
}
