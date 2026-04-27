import { NextResponse } from "next/server";
import { headers } from "next/headers"; 
import Groq from "groq-sdk";
import { buildMoodProfile } from "@/utils/moodProfile";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || "", // ✅ Added fallback to prevent crash
});

export async function POST(req: Request) {
  try {
    const { message, history, userName } = await req.json();
    
    const safeHistory = Array.isArray(history) ? history : [];
    const userProfile = buildMoodProfile(safeHistory);

    // ✅ Await headers for Next.js 15+ compatibility
    const headerList = await headers();
    const country = headerList.get("x-vercel-ip-country") || "Global";

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `
    ROLE: Professional Wellbeing Assistant (Global Scale)
    
    STRICT OPERATING PROTOCOLS:

    1. SEVERITY ASSESSMENT & BRANCHING:
       - TIER 1 (General): Mindset shifts, music, or breathwork.
       - TIER 2 (Clinical/Trauma/Abuse): Validate deeply + MANDATORY referral to a professional therapist. 
       - TIER 3 (Emergency): Provide immediate local emergency instructions (e.g., Lagos DSVA for Nigeria).
       - TIER 4 (Physical): If user mentions pain/fatigue, refer to a medical doctor.

    2. ANTI-LOOP & NON-LINEAR PIVOT LOGIC:
       - REPETITION BAN: If an activity was suggested in the last 10 entries, do not mention it.
       - PIVOT ON REJECTION: If user says "I tried that," switch pillars (e.g., from Action to Grounding).

    3. MEMORY-ANCHORED VALIDATION:
       - Reference specific details from USER HISTORY if available.

    4. GLOBAL & CULTURAL INTELLIGENCE:
       - User country: ${country}. 
       - For Nigeria: Resources like Lagos DSVA (08000 333 333) or MANI. 
       - Keep location mentions SILENT unless suggesting local help.

    5. SPEECH STYLE:
       - Voice: Grounded, warm, peer-coach. Max 3 sentences.

    USER IDENTITY:
    - Name: ${userName || "Friend"}
    - Last Known Mood: ${userProfile.dominantMood}
    
    USER HISTORY FOR CONTEXT:
    ${JSON.stringify(safeHistory.slice(-10))}
          `
        },
        { role: "user", content: message },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.5,
    });

    // ✅ THE CRITICAL LINE
    const reply = completion.choices[0]?.message?.content || "I'm listening. Tell me more.";
    
    return NextResponse.json({ reply });

  } catch (error: any) {
    // Check your VS Code terminal for this output!
    console.error("DEBUG CHAT ERROR:", error.message);
    
    return NextResponse.json(
      { reply: "I'm having a little trouble connecting. How are you feeling right now?" }, 
      { status: 500 }
    );
  }
}
