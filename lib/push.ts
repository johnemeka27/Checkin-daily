import webpush from "web-push";

webpush.setVapidDetails(
  "mailto:test@example.com",
  process.env.VAPID_PUBLIC!,
  process.env.VAPID_PRIVATE!
);

export async function sendPush(sub: any) {
  await webpush.sendNotification(
    sub,
    JSON.stringify({
      title: "Mood Check-in 💜",
      body: "How are you feeling today?",
    })
  );
}