import { createPDF } from "@/lib/pdf";

export async function POST(req: Request) {
  const { data } = await req.json();

  createPDF(data);

  return Response.json({ ok: true });
}