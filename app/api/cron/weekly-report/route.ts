import { supabase } from "@/lib/supabase";
import { sendEmail } from "@/lib/email";

export async function GET() {
  const { data: users } = await supabase.from("users").select("*");

  for (const user of users || []) {
    const { data: checkins } = await supabase
      .from("checkins")
      .select("*")
      .eq("user_id", user.id);

    const report = `Your weekly mood summary: ${checkins?.length || 0} entries`;

    await sendEmail(user.email, report);
  }

  return Response.json({ ok: true });
}