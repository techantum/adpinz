import { getPublicCatalog } from "@/lib/public-catalog";

export async function GET() {
  const data = await getPublicCatalog();
  return Response.json(data);
}
