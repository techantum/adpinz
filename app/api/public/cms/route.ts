import { getPublicCms } from "@/lib/cms";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const slug = url.searchParams.get("slug");
  const slugsParam = url.searchParams.get("slugs");
  const slugs = slug
    ? [slug, "global"]
    : slugsParam
      ? slugsParam.split(",").map((item) => item.trim()).filter(Boolean)
      : undefined;

  const data = await getPublicCms(slugs);
  return Response.json(data);
}
