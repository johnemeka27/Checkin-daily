import { sendEmail } from "@/lib/email";

export async function POST(req: Request) {
  const { email, report } = await req.json();

  await sendEmail(email, report);

  return Response.json({ success: true });
}