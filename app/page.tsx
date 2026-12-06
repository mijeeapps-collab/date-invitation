
"use client";

import { useState } from "react";

export default function Home() {
  const [accepted, setAccepted] = useState(false);
  const [date, setDate] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [noText, setNoText] = useState("😊 Үгүй");
  const [noPosition, setNoPosition] = useState({
    x: 0,
    y: 0,
  });
  const [noEscaped, setNoEscaped] = useState(false);

  // Үгүй товчийг зугтаах
  
  const escapeMessages = [
    "😜 Барьж чадахгүй!",
    "🙈 Намайг битгий бариарай!",
    "🏃 Би зугтлаа!",
    "😂 Үгүй л гэж байна шүү!",
    "💕 Тийм товчоо дараач!",
    "🤭 Хэхэ, алдчихлаа!",
    "🐰 Баяртай!",
    "❤️ Намайг баривал Тийм дараарай!",
  ];

  const escapeNo = () => {
    const area = document.getElementById("button-area");
    const button = document.getElementById("no-button");

    if (!area || !button) return;

    const areaRect = area.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();

    const maxX = Math.max(0, areaRect.width - buttonRect.width - 16);
    const maxY = 35;

    setNoPosition({
      x: Math.random() * maxX,
      y: Math.random() * maxY,
    });

    setNoEscaped(true);

    setNoText((previous) => {
      const index = escapeMessages.indexOf(previous);
      return escapeMessages[
        (index + 1) % escapeMessages.length
      ];
    });
  };


  // Тийм товч
  const handleAccept = async () => {
    setAccepted(true);

    try {
      await fetch("/api/accept", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          answer: "Тийм ❤️",
          date,
          suggestion,
        }),
      });
    } catch (error) {
      console.error("Failed to save response:", error);
    }
  };

  return (
    <main className="min-h-screen bg-linear-to-b from-pink-100 via-rose-50 to-white flex items-center justify-center p-6">

      <div
        id="date-card"
        className="relative max-w-xl w-full rounded-3xl bg-white/80 backdrop-blur-lg shadow-2xl p-8 sm:p-10 text-center overflow-hidden"
      >

        <h1 className="text-5xl mb-6">❤️</h1>

        <h2 className="text-3xl sm:text-4xl font-bold text-pink-600 mb-6">
          Хөөрхөн Оюунгэрэл тантай болзоонд явж болох уу？
        </h2>

        <p className="text-gray-700 leading-8 text-lg">
          Би чамд нэгэн санал тавихыг хүсч байна.
          <br /><br />
          Хэрвээ боломжтой бол, надтай хамтдаа
          нэгэн өдрийг өнгөрөөхийг хүсч байна.
          <br /><br />
          Хэрвээ чи сонирхож байвал доорх хэсгийг бөглөөрэй ❤️
        </p>

        <div className="mt-8 space-y-3 text-gray-600">
          <p>🍽 Өдрийн зоог → Аквариум → Кафе</p>
          <p>Тэр өдөрт чиний хүссэн газруудаар явж болно 🫠</p>
        </div>

        {!accepted ? (
          <>
            {/* Огноо сонгох */}
            <div className="mt-8 text-left">
              <label className="mb-3 block text-pink-600 font-bold">
                📅 Хэзээ хамтдаа болзох вэ?
              </label>

              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toLocaleDateString("en-CA", {
                  timeZone: "Asia/Tokyo",
                })}
                style={{ colorScheme: "light" }}
                className="block w-full min-w-0 appearance-none rounded-2xl border-2 border-pink-200 bg-pink-50 px-4 py-4 text-base font-semibold text-gray-700 shadow-sm outline-none focus:border-pink-400 focus:ring-4 focus:ring-pink-100"
              />
            </div>

            {/* Date санал */}
            <div className="mt-6 text-left">
              <label className="block text-pink-600 font-bold mb-2">
                💌 Чи хаашаа явмаар байна?
              </label>

              <textarea
                value={suggestion}
                onChange={(e) => setSuggestion(e.target.value)}
                placeholder="Жишээ нь: Диснейлэнд явмаар байна, гоё ресторан ормоор байна гэх мэт..."
                rows={4}
                className="w-full rounded-xl border border-pink-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-pink-300 text-gray-700 resize-none"
              />
            </div>

            {/* Товчнууд */}
            <div
              className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4"
            >
              {/* Тийм товч */}
              <button
                onClick={handleAccept}
                className="relative z-10 rounded-full bg-pink-500 px-8 py-3 text-white font-bold hover:bg-pink-600 transition shadow-lg"
              >
                ❤️ Тийм. Мэдээж би явна！！
              </button>

              {/* Үгүй товчны тусдаа зугтах хүрээ */}
              <div
                id="button-area"
                className="relative w-[220px] h-[65px] flex items-center justify-center"
              >
                <button
                  id="no-button"
                  onMouseEnter={escapeNo}
                  onPointerDown={(e) => {
                    if (e.pointerType === "touch") {
                      e.preventDefault();
                      escapeNo();
                    }
                  }}
                  style={
                    noEscaped
                      ? {
                          position: "absolute",
                          left: noPosition.x,
                          top: noPosition.y,
                          transition: "left 0.35s ease, top 0.35s ease",
                          zIndex: 20,
                          touchAction: "none",
                        }
                      : {}
                  }
                  className="rounded-full border-2 border-orange-500 bg-orange-500 px-6 py-3 text-white font-extrabold shadow-lg hover:bg-orange-600 whitespace-nowrap"
                >
                  {noText}
                </button>
              </div>
            </div>
          </>
        ) : (
          /* БОЛЗОО БАТАЛГААЖСАН */
          <div className="mt-10 relative overflow-hidden py-10">

            {/* Хөөрөх зүрхнүүд */}
            {Array.from({ length: 30 }).map((_, i) => (
              <span
                key={i}
                className="floating-heart"
                style={{
                  left: `${(i * 37) % 100}%`,
                  animationDelay: `${(i % 10) * 0.3}s`,
                  animationDuration: `${3 + (i % 5) * 0.7}s`,
                  fontSize: `${18 + (i % 4) * 7}px`,
                }}
              >
                {["❤️", "💕", "💗", "💖", "💘"][i % 5]}
              </span>
            ))}

            <div className="relative z-10">

              <div className="text-6xl animate-bounce mb-6">
                🥰
              </div>

              <h3 className="text-3xl sm:text-4xl font-bold text-pink-600">
                🎉 Бидний болзоо баталгаажлаа!
              </h3>

              <p className="mt-5 text-lg text-gray-700">
                Чамтайгаа уулзахыг тэсэн ядан хүлээж байна ❤️
              </p>

              {date && (
                <p className="mt-5 text-pink-600 font-bold">
                  📅 Болзох өдөр: {date}
                </p>
              )}

              {suggestion && (
                <div className="mt-4 rounded-2xl bg-pink-50 p-4">
                  <p className="font-bold text-pink-600">
                    💌 Чиний санал:
                  </p>
                  <p className="mt-2 text-gray-700 whitespace-pre-wrap">
                    {suggestion}
                  </p>
                </div>
              )}

              <p className="mt-8 text-xl font-bold text-pink-500">
                Хамтдаа мартагдашгүй дурсамж бүтээцгээе 🥰
              </p>

              <div className="mt-6 text-3xl">
                💕 💗 💖 💘 💕
              </div>

            </div>
          </div>
        )}

      </div>
    </main>
  );
}
