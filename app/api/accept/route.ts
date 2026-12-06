
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    console.log("API called");

    const body = await req.json();

    const date = body.date
      ? new Date(`${body.date}T00:00:00`).toLocaleDateString("ja-JP", {
          year: "numeric",
          month: "long",
          day: "numeric",
          weekday: "long",
          timeZone: "Asia/Tokyo",
        })
      : "未定";

    const suggestion =
      typeof body.suggestion === "string" && body.suggestion.trim()
        ? body.suggestion.trim()
        : "特になし";

    const message =
      `💌 デートのお誘いに返信がありました！\n\n` +
      `🎉 回答：${body.answer || "未回答"}\n\n` +
      `📅 デートの日：${date}\n\n` +
      `💌 行きたい場所・リクエスト：\n${suggestion}\n\n` +
      `📍 集合場所：東京駅\n\n` +
      `🍽 デートプラン：\n` +
      `・ランチ\n` +
      `・水族館\n` +
      `・カフェ\n\n` +
      `💕 素敵な一日になりますように！\n\n` +
      `📨 送信日時：${new Date().toLocaleString("ja-JP", {
        timeZone: "Asia/Tokyo",
      })}`;

    const response = await fetch(
      "https://api.line.me/v2/bot/message/push",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.LINE_CHANNEL_ACCESS_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          to: process.env.LINE_USER_ID,
          messages: [
            {
              type: "text",
              text: message,
            },
          ],
        }),
      }
    );

    const responseText = await response.text();

    console.log("LINE Status:", response.status);
    console.log("LINE Response:", responseText);

    return NextResponse.json({
      success: response.ok,
      status: response.status,
      response: responseText,
    });
  } catch (err) {
    console.error("LINE API Error:", err);

    return NextResponse.json(
      {
        error: String(err),
      },
      {
        status: 500,
      }
    );
  }
}
