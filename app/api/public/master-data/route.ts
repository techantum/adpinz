import { getMasterDropdowns } from "@/lib/master-data";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const groupsParam = url.searchParams.get("groups");
  const groups = groupsParam
    ? groupsParam.split(",").map((item) => item.trim()).filter(Boolean)
    : undefined;

  const data = await getMasterDropdowns({ groups, includeInactive: false });
  return Response.json(data);
}
