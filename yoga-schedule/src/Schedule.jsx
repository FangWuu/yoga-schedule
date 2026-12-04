"use client";
import React, { useRef, useEffect, useState } from "react";
import headerBg from "./background3.jpg";
import bodyBg from "./background3.jpg";
import footerBg from "./background3.jpg";
import logoImg from "./logo.jpg";

const initialSchedule = [
  {
    day: "MON",
    date: "10 AUG",
    classes: [
      { time: "07:15 - 08:15", name: "INVERSION YOGA", instructor: "RANA" },
      {
        time: "07:15 - 08:45",
        name: "ADVANCE CLASS (DROP IN 250K) (lầu 4)",
        instructor: "SINGH",
      },
      { time: "11:45 - 12:45", name: "HATHA YOGA (lầu 4)", instructor: "Cô Tư" },
      { time: "15:00 - 16:00", name: "BACK & TWIST", instructor: "SINGH" },
      { time: "18:00 - 19:00", name: "BACK BENDING", instructor: "SINGH" },
      "OFF",
    ],
  },
  {
    day: "TUE",
    date: "11 AUG",
    classes: [
      { time: "07:15 - 08:15", name: "STICK YOGA", instructor: "SINGH" },
      { time: "09:00 - 11:00", name: "ASHTANGA (DROP IN 250K)", instructor: "SINGH" },
      "OFF",
      { time: "15:00 - 16:00", name: "ASHTANGA", instructor: "RANA" },
      { time: "18:00 - 19:00", name: "BLOCK YOGA", instructor: "SINGH" },
      { time: "19:30 - 20:30", name: "HATHA YOGA (lầu 4)", instructor: "Cô Phương" },
    ],
  },
  {
    day: "WED",
    date: "12 AUG",
    classes: [
      { time: "07:15 - 08:15", name: "HIP OPENING", instructor: "SINGH" },
      { time: "09:00 - 11:00", name: "ASHTANGA (DROP IN 250K)", instructor: "SINGH" },
      { time: "11:45 - 12:45", name: "HATHA YOGA (lầu 4)", instructor: "Cô Tư" },
      { time: "15:00 - 16:00", name: "HIP OPENING WITH WHEELS", instructor: "SINGH" },
      { time: "18:00 - 19:00", name: "BACK BENDING", instructor: "ZULKA" },
      "OFF",
    ],
  },
  {
    day: "THU",
    date: "13 AUG",
    classes: [
      { time: "07:15 - 08:15", name: "BACK BENDING", instructor: "RANA" },
      { time: "09:00 - 11:00", name: "ASHTANGA (DROP IN 250K)", instructor: "SINGH" },
      "OFF",
      { time: "15:00 - 16:00", name: "BACK BENDING", instructor: "RANA" },
      { time: "18:00 - 19:30", name: "ADVANCE CLASS (DROP IN 250K)", instructor: "SINGH" },
      { time: "19:30 - 20:30", name: "HATHA YOGA (lầu 4)", instructor: "Cô Phương" },
    ],
  },
  {
    day: "FRI",
    date: "14 AUG",
    classes: [
      { time: "07:15 - 08:15", name: "BACK BENDING", instructor: "SINGH" },
      { time: "09:00 - 11:00", name: "ASHTANGA (DROP IN 250K)", instructor: "SINGH" },
      { time: "11:45 - 12:45", name: "HATHA YOGA (lầu 4)", instructor: "Cô Tư" },
      { time: "15:00 - 16:00", name: "HATHA FLOW", instructor: "SINGH" },
      { time: "18:00 - 19:00", name: "SHOULDER TWISTING", instructor: "SINGH" },
      "OFF",
    ],
  },
  {
    day: "SAT",
    date: "15 AUG",
    classes: [
      { time: "07:15 - 08:15", name: "BACK & TWIST", instructor: "SINGH" },
      { time: "09:00 - 11:00", name: "ADVANCE CLASS (DROP IN 250K)", instructor: "SINGH" },
      "OFF",
      { time: "15:00 - 16:00", name: "VINYASA", instructor: "SINGH" },
      { time: "18:00 - 19:00", name: "STICK YOGA", instructor: "SINGH" },
      { time: "19:30 - 20:30", name: "HATHA YOGA (lầu 4)", instructor: "Cô Phương" },
    ],
  },
  {
    day: "SUN",
    date: "16 AUG",
    classes: [
      "OFF",
      { time: "09:00 - 11:00", name: "ADVANCE CLASS (DROP IN 250K)", instructor: "SINGH" },
      "OFF",
    ],
  },
];

function parseDDMMYYYY(input) {
  const m = input.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!m) return null;

  const dd = Number(m[1]);
  const mm = Number(m[2]);
  const yyyy = Number(m[3]);

  const d = new Date(yyyy, mm - 1, dd, 12, 0, 0, 0);

  if (
    d.getFullYear() !== yyyy ||
    d.getMonth() !== mm - 1 ||
    d.getDate() !== dd
  ) {
    return null;
  }

  return d;
}

function formatDayDate(dateObj) {
  const day = String(dateObj.getDate()).padStart(2, "0");
  const month = new Intl.DateTimeFormat("en", { month: "short" })
    .format(dateObj)
    .toUpperCase();

  return `${day} ${month}`;
}

function getMondayIndex(dateObj) {
  return (dateObj.getDay() + 6) % 7;
}

function renderClassName(name, goldTextStyle) {
  if (!name || typeof name !== "string") {
    return <span style={goldTextStyle}> </span>;
  }

  const matches = [...name.matchAll(/\([^()]*\)/g)].map((m) => m[0]);
  const mainName = name.replace(/\s*\([^()]*\)/g, "").trim();

  const titleWords = mainName.split(/\s+/);
  let titleLines = [];
  let detailLines = matches;

  if (titleWords.length <= 2) {
    titleLines = [mainName];
  } else if (titleWords.length === 3) {
    titleLines = [titleWords.slice(0, 2).join(" "), titleWords[2]];
  } else {
    const mid = Math.ceil(titleWords.length / 2);
    titleLines = [
      titleWords.slice(0, mid).join(" "),
      titleWords.slice(mid).join(" "),
    ];
  }

  return (
    <>
      <div className="flex flex-col items-center justify-center gap-[1px]">
        {titleLines.map((line, idx) => (
          <span
            key={idx}
            className="block text-[13px] font-extrabold leading-[1.15] text-center whitespace-nowrap"
            style={{
              ...goldTextStyle,
              letterSpacing: "0.02em",
            }}
          >
            {line}
          </span>
        ))}
      </div>

      {detailLines.length > 0 && (
        <div className="mt-1 flex flex-col items-center justify-center gap-[1px]">
          {detailLines.map((detail, idx) => (
            <span
              key={idx}
              className="block text-[9.5px] font-semibold leading-[1.1] text-center whitespace-nowrap"
              style={{
                ...goldTextStyle,
                letterSpacing: "0.01em",
              }}
            >
              {detail}
            </span>
          ))}
        </div>
      )}
    </>
  );
}

export default function YogaSchedule() {
  const [data, setData] = useState(initialSchedule);
  const [isEditing, setIsEditing] = useState(false);
  const [weekInput, setWeekInput] = useState("");
  const [weekError, setWeekError] = useState("");

  const contentRef = useRef(null);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Montserrat:wght@600;700;800&display=swap";
    document.head.appendChild(link);

    return () => document.head.removeChild(link);
  }, []);

  const goldTextStyle = {
    backgroundImage: "linear-gradient(180deg,#d4a017,#f5d76e,#fdf3c4)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  };

  const offGoldStyle = {
    color: "#f6d26b",
    textShadow: "0 0 1px rgba(0,0,0,0.6), 0 0 3px rgba(255,215,0,0.55)",
  };

  const handleClassChange = (dayIndex, classIndex, field, value) => {
    setData((prev) => {
      const copy = prev.map((day) => ({
        ...day,
        classes: [...day.classes],
      }));

      const item = copy[dayIndex].classes[classIndex];
      const currentItem =
        item === "OFF" ? { time: "", name: "OFF", instructor: "" } : item;

      copy[dayIndex].classes[classIndex] = {
        ...currentItem,
        [field]: value,
      };

      return copy;
    });
  };

  const handleDayFieldChange = (dayIndex, field, value) => {
    setData((prev) => {
      const copy = prev.map((day) => ({
        ...day,
        classes: [...day.classes],
      }));

      copy[dayIndex] = {
        ...copy[dayIndex],
        [field]: value,
      };

      return copy;
    });
  };

  const updateWeekFromAnyDate = (input) => {
    const picked = parseDDMMYYYY(input);

    if (!picked) {
      setWeekError("Invalid date. Use dd/mm/yyyy (e.g. 29/12/2025).");
      return;
    }

    setWeekError("");

    const offsetFromMon = getMondayIndex(picked);
    const monday = new Date(picked);
    monday.setDate(picked.getDate() - offsetFromMon);

    setData((prev) =>
      prev.map((dayObj, i) => {
        const d = new Date(monday);
        d.setDate(monday.getDate() + i);
        return {
          ...dayObj,
          date: formatDayDate(d),
        };
      })
    );
  };

  const handleDownload = async () => {
    const node = contentRef.current;
    if (!node) return;

    const { toPng } = await import("html-to-image");

    if (document.fonts?.ready) {
      await document.fonts.ready;
    }

    const dataUrl = await toPng(node, {
      pixelRatio: 2,
      cacheBust: true,
    });

    const link = document.createElement("a");
    link.download = "yoga_schedule_905x1380.png";
    link.href = dataUrl;
    link.click();
  };

  return (
    <div className="min-h-screen min-w-[969px] bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-8">
      <div className="fixed top-4 right-4 z-50 flex gap-2 items-center">
        <div className="flex flex-col items-end">
          <div className="flex gap-2 items-center">
            <input
              value={weekInput}
              onChange={(e) => setWeekInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  updateWeekFromAnyDate(weekInput);
                }
              }}
              placeholder="dd/mm/yyyy (e.g. 29/12/2025)"
              className="w-[220px] rounded-full px-3 py-1 text-xs bg-white shadow ring-1 ring-black/10"
            />

            <button
              onClick={() => updateWeekFromAnyDate(weekInput)}
              className="rounded-full px-3 py-1 text-xs font-semibold bg-white shadow ring-1 ring-black/10 hover:bg-gray-50"
            >
              Set week
            </button>
          </div>

          {weekError && (
            <div className="mt-1 text-[11px] text-red-600 bg-white/80 px-2 py-1 rounded">
              {weekError}
            </div>
          )}
        </div>

        <button
          onClick={() => setIsEditing((e) => !e)}
          className="rounded-full px-3 py-1 text-xs font-semibold bg-amber-100 text-amber-900 shadow ring-1 ring-amber-300 hover:bg-amber-200"
        >
          {isEditing ? "✅ Done Editing" : "✏️ Edit Schedule"}
        </button>

        <button
          onClick={handleDownload}
          className="rounded-full px-3 py-1 text-xs font-semibold bg-white shadow ring-1 ring-black/10 hover:bg-gray-50"
        >
          Download PNG
        </button>
      </div>

      <div
        ref={contentRef}
        className="w-[905px] h-[1380px] shrink-0 bg-white shadow-2xl rounded-2xl overflow-hidden grid grid-rows-[auto,minmax(0,1fr),auto]"
        style={{ fontFamily: "'Inter', ui-sans-serif, system-ui" }}
      >
        <div className="relative h-[260px] overflow-hidden rounded-t-2xl">
          <img
            src={headerBg}
            alt="Yoga header background"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/40 to-white/0" />

          <div className="relative z-10 px-12 py-8 flex items-start justify-between">
            <div className="flex flex-col">
              <div className="w-16 h-16 bg-white/40 rounded-full grid place-items-center backdrop-blur-sm mb-3">
                <div className="text-black text-2xl">🧘</div>
              </div>

              <h1 className="text-black text-[56px] leading-tight font-light tracking-tight">
                YOGA CLASS
              </h1>

              <h2 className="text-black text-[56px] leading-tight font-light tracking-tight">
                SCHEDULE
              </h2>

              <div className="h-1 w-28 bg-black/60 mt-4 rounded-full" />
            </div>

            <img
              src={logoImg}
              alt="Yoga Center Logo"
              className="h-12 w-auto mt-1 drop-shadow-md rounded-sm select-none pointer-events-none"
            />
          </div>
        </div>

        <div
          className="px-6 py-6 min-h-0"
          style={{
            backgroundImage: `url(${bodyBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="grid grid-cols-7 gap-2 h-full min-h-0">
            {data.map((day, idx) => (
              <div
                key={idx}
                className="grid grid-rows-[auto,minmax(0,1fr)] min-w-0 min-h-0"
              >
                <div
                  className="bg-gradient-to-br from-gray-400 to-gray-300 rounded-t-xl px-2 py-2 text-center"
                  style={{
                    fontFamily: "'Montserrat','Inter',ui-sans-serif",
                  }}
                >
                  {isEditing ? (
                    <div className="flex flex-col gap-1">
                      <input
                        className="w-full text-[11px] font-extrabold uppercase tracking-[0.12em] text-center rounded bg-white/60 text-gray-800 px-1 py-0.5"
                        value={day.day}
                        onChange={(e) =>
                          handleDayFieldChange(idx, "day", e.target.value)
                        }
                      />

                      <input
                        className="w-full text-[10px] tracking-wide text-center rounded bg-white/60 text-gray-700 px-1 py-0.5"
                        value={day.date}
                        onChange={(e) =>
                          handleDayFieldChange(idx, "date", e.target.value)
                        }
                      />
                    </div>
                  ) : (
                    <>
                      <div className="text-gray-700 text-sm font-extrabold tracking-[0.08em]">
                        {day.day}
                      </div>

                      <div className="text-gray-600 text-[11px] tracking-wide">
                        {day.date}
                      </div>
                    </>
                  )}
                </div>

                <div className="bg-[#D3B683] rounded-b-xl p-2 border border-[#c9a463] border-t-0 h-full box-border min-w-0 min-h-0">
                  <ul className="flex flex-col h-full gap-1.5 list-none m-0 p-0">
                    {day.classes.map((classItem, classIdx) => {
                      const isOff =
                        classItem === "OFF" ||
                        (typeof classItem === "object" &&
                          classItem?.name === "OFF");

                      const isSecondRow = classIdx === 1;

                      return (
                        <li
                          key={classIdx}
                          className="min-h-0 min-w-0 flex items-stretch"
                          style={{
                            flex:
                              isSecondRow && idx !== 6
                                ? "1.55 1 0%"
                                : "1 1 0%",
                          }}
                        >
                          {isEditing ? (
                            <div className="flex-1 min-h-0 min-w-0 flex flex-col items-center justify-center bg-[#3b2b1e] rounded-lg px-1.5 py-1.5 shadow-md border border-[#f5d76e]/70 text-center">
                              <input
                                className="w-full mb-1 text-[11px] px-1 py-0.5 rounded bg-black/20 text-amber-100 text-center"
                                value={classItem?.time || ""}
                                onChange={(e) =>
                                  handleClassChange(
                                    idx,
                                    classIdx,
                                    "time",
                                    e.target.value
                                  )
                                }
                                placeholder="Giờ"
                              />

                              <input
                                className="w-full mb-1 text-[12px] px-1 py-0.5 rounded bg-black/20 text-amber-100 text-center"
                                value={
                                  classItem === "OFF"
                                    ? "OFF"
                                    : classItem?.name || ""
                                }
                                onChange={(e) =>
                                  handleClassChange(
                                    idx,
                                    classIdx,
                                    "name",
                                    e.target.value
                                  )
                                }
                                placeholder="Tên lớp"
                              />

                              <input
                                className="w-full text-[11px] px-1 py-0.5 rounded bg-black/20 text-amber-100 text-center"
                                value={classItem?.instructor || ""}
                                onChange={(e) =>
                                  handleClassChange(
                                    idx,
                                    classIdx,
                                    "instructor",
                                    e.target.value
                                  )
                                }
                                placeholder="Giáo viên"
                              />
                            </div>
                          ) : isOff ? (
                            <div
                              className="flex-1 min-h-0 flex items-center justify-center rounded-lg bg-[#3b2b1e] text-[15px] font-extrabold tracking-widest"
                              style={{
                                ...offGoldStyle,
                                fontFamily: "'Montserrat','Inter',ui-sans-serif",
                              }}
                            >
                              OFF
                            </div>
                          ) : (
                            <div className="flex-1 min-h-0 min-w-0 flex flex-col items-center justify-center bg-[#3b2b1e] rounded-lg px-1.5 py-2 shadow-md border border-[#f5d76e]/70 text-center">
                              <div
                                className="w-full text-[12px] font-semibold mb-1 whitespace-nowrap leading-none shrink-0"
                                style={{
                                  ...goldTextStyle,
                                  fontVariantNumeric: "tabular-nums",
                                  letterSpacing: "0.01em",
                                }}
                              >
                                {classItem.time}
                              </div>

                              <div
                                className="w-full text-center shrink-0"
                                style={{
                                  fontFamily: "'Montserrat','Inter',ui-sans-serif",
                                }}
                              >
                                {renderClassName(classItem.name, goldTextStyle)}
                              </div>

                              <div
                                className="w-full text-[11px] font-semibold mt-1.5 shrink-0 text-center whitespace-nowrap"
                                style={{
                                  ...goldTextStyle,
                                  fontFamily: "'Montserrat','Inter',ui-sans-serif",
                                  letterSpacing: "0.08em",
                                  lineHeight: "1.1",
                                }}
                              >
                                {classItem.instructor}
                              </div>
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="relative border-t border-gray-200"
          style={{
            backgroundImage: `url(${footerBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-white/80" />

          <div className="relative px-12 py-8">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3
                  className="text-gray-800 tracking-wider mb-3 flex items-center gap-2 text-base font-semibold"
                  style={{
                    fontFamily: "'Montserrat','Inter',ui-sans-serif",
                  }}
                >
                  <span>📋</span> CLASS RULES
                </h3>

                <ul className="space-y-2 text-[13px] text-gray-700 leading-relaxed">
                  <li className="flex gap-2">
                    <span className="text-gray-400">1.</span>
                    <span>Please maintain silence – no chit-chat during class.</span>
                  </li>

                  <li className="flex gap-2">
                    <span className="text-gray-400">2.</span>
                    <span>Mobile phone use is not allowed during class.</span>
                  </li>

                  <li className="flex gap-2">
                    <span className="text-gray-400">3.</span>
                    <span>Let's keep the space peaceful and focused.</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3
                  className="text-gray-800 tracking-wider mb-3 flex items-center gap-2 text-base font-semibold"
                  style={{
                    fontFamily: "'Montserrat','Inter',ui-sans-serif",
                  }}
                >
                  <span>📍</span> CONTACT INFO
                </h3>

                <div className="space-y-2 text-[13px] text-gray-700 leading-relaxed">
                  <p>111 Dao Duy Tu, Dien Hong Ward</p>
                  <p>District 10, HCMC</p>
                  <p>0334644696 (Thuy)</p>
                  <p className="pt-2 text-gray-900 font-semibold">
                    www.yogagoals.vn
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
