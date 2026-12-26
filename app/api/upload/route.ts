import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { requireUser, jsonError } from "@/lib/guards";

export async function POST(request: Request) {
  try {
    await requireUser();
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      return Response.json({ error: "Choose an image file." }, { status: 400 });
    }
    const image = file.type.startsWith("image/");
    const video = file.type === "video/mp4" || file.type === "video/webm" || file.type === "video/quicktime";
    if (!image && !video) {
      return Response.json({ error: "Only image or video uploads are allowed." }, { status: 400 });
    }
    const bytes = Buffer.from(await file.arrayBuffer());
    const ext = path.extname(file.name) || ".jpg";
    const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`;
    const dir = path.join(process.cwd(), "public", "uploads");
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, filename), bytes);
    return Response.json({ path: `/uploads/${filename}` });
  } catch (error) {
    return jsonError(error);
  }
}
