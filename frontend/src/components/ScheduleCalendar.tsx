// src/components/ScheduleCalendar.tsx
import { useState, useEffect } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";

const localizer = momentLocalizer(moment);

// バックエンド DTO に対応した型
type TicketLotteryDto = {
  performanceName: string;
  announcementDate: string;
  durationHours: string;
  media: string;
};

type PaymentDeadlineDto = {
  performanceOrEvent: string;
  paymentDate: string;
  paymentMethod: string;
};

type ReleaseDto = {
  title: string;
  category: string;
  releaseDate: string;
};

type LiveEventDto = {
  eventName: string;
  location: string;
  startDateTime: string;
  durationHours: string;
};

type CreateEventDto =
  | ({ type: "TicketLottery" } & TicketLotteryDto)
  | ({ type: "PaymentDeadline" } & PaymentDeadlineDto)
  | ({ type: "Release" } & ReleaseDto)
  | ({ type: "LiveEvent" } & LiveEventDto);

type BaseEvent = {
  id: string;
  type: CreateEventDto["type"];
  allDay: boolean;
  start: Date;
  end: Date;
  title: string;
};

const eventColors: Record<BaseEvent["type"], string> = {
  TicketLottery: "#f87171",
  PaymentDeadline: "#fb923c",
  Release: "#60a5fa",
  LiveEvent: "#4ade80",
};

export default function ScheduleCalendar() {
  const [events, setEvents] = useState<BaseEvent[]>([]);
  const [selectedType, setSelectedType] = useState<BaseEvent["type"] | "">("");
  const [formData, setFormData] = useState<any>({});
  const [date, setDate] = useState<Date>(new Date());
  const [view, setView] = useState<string>("month");

  const today = new Date(Date.now() + 9 * 60 * 60 * 1000);
  const defaultDate = today.toISOString().slice(0, 10);
  const defaultDateTime = today.toISOString().slice(0, 16);

  const resetForm = (type: BaseEvent["type"] | "") => {
    if (type === "TicketLottery") {
      setFormData({
        announcementDate: defaultDateTime,
        durationHours: "1",
        performanceName: "",
        media: "",
      });
    } else if (type === "PaymentDeadline") {
      setFormData({
        paymentDate: defaultDate,
        performanceOrEvent: "",
        paymentMethod: "",
      });
    } else if (type === "Release") {
      setFormData({
        releaseDate: defaultDate,
        title: "",
        category: "",
      });
    } else if (type === "LiveEvent") {
      setFormData({
        startDateTime: defaultDateTime,
        durationHours: "2",
        eventName: "",
        location: "",
      });
    } else {
      setFormData({});
    }
  };
  // ✅ 追加するのはこれだけ（初期ロード）
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch("http://localhost:5153/api/events");
        if (!res.ok) {
          console.error("イベント取得失敗", await res.text());
          return;
        }
        const data: (CreateEventDto & { id: string })[] = await res.json();

        console.log(data);
        const mapped = data.map((e) => {
          switch (e.type) {
            case "TicketLottery": {
              const start = new Date(e.start);
              const duration = e.ticketLotteryInfo?.durationHours ?? 0;
              const end = new Date(start.getTime() + duration * 3600 * 1000);
              return {
                id: e.id,
                type: e.type,
                start,
                end,
                allDay: false,
                title: `${e.title}（${e.ticketLotteryInfo?.media ?? ""}）`,
              };
            }
            case "PaymentDeadline": {
              const start = new Date(e.start);
              const end = new Date(e.end);
              return {
                id: e.id,
                type: e.type,
                start,
                end,
                allDay: true,
                title: `${e.title}（${e.paymentDeadlineInfo?.paymentMethod ?? ""}）`,
              };
            }
            case "Release": {
              const start = new Date(e.start);
              const end = new Date(e.end);
              return {
                id: e.id,
                type: e.type,
                start,
                end,
                allDay: true,
                title: `${e.title}（${e.releaseInfo?.category ?? ""}）`,
              };
            }
            case "LiveEvent": {
              const start = new Date(e.start);
              const duration = e.liveEventInfo?.durationHours ?? 0;
              const end = new Date(start.getTime() + duration * 3600 * 1000);
              return {
                id: e.id,
                type: e.type,
                start,
                end,
                allDay: false,
                title: `${e.title}${e.location ? `＠${e.location.name}` : ""}`,
              };
            }
          }
        });
        console.log(mapped);
        setEvents(mapped);
      } catch (err) {
        console.error("ネットワークエラー", err);
      }
    };

    fetchEvents();
  }, []);

    /** イベント追加 */
  const handleAddEvent = async () => {
    if (!selectedType) return;

    const id = `${Date.now()}`;
    let newEvent: BaseEvent | null = null;
    let body: any = null;
    let apiUrl: string | null = null;
    apiUrl = "http://localhost:5153";

    try {
      switch (selectedType) {
        case "TicketLottery": {
          const start = new Date(formData.announcementDate);
          const hours = parseInt(formData.durationHours || "0", 10) || 0;
          const end = new Date(start.getTime() + hours * 60 * 60 * 1000);
          const title = `${formData.performanceName || "当落"}（${formData.media || ""}）`.trim();
          newEvent = { id, type: "TicketLottery", allDay: false, start, end, title };

          body = {
            title,
            start: start.toISOString(),
            end: end.toISOString(),
            location: null, // 任意
            media: formData.media || "",
            durationHours: hours,
          };
          apiUrl += "/api/events/ticket-lottery";
          break;
        }
        case "PaymentDeadline": {
          const start = new Date(formData.paymentDate);
          const end = start;
          const title = `${formData.performanceOrEvent || "支払期限"}（${formData.paymentMethod || ""}）`.trim();
          newEvent = { id, type: "PaymentDeadline", allDay: true, start, end, title };

          body = {
            title,
            start: start.toISOString(),
            end: end.toISOString(),
            location: null,
            paymentMethod: formData.paymentMethod || "",
          };
          apiUrl += "/api/events/payment-deadline";
          break;
        }
        case "Release": {
          const start = new Date(formData.releaseDate);
          const end = start;
          const title = `${formData.title || "リリース"}（${formData.category || ""}）`.trim();
          newEvent = { id, type: "Release", allDay: true, start, end, title };

          body = {
            title,
            start: start.toISOString(),
            end: end.toISOString(),
            location: null,
            category: formData.category || "",
          };
          apiUrl += "/api/events/release";
          break;
        }
        case "LiveEvent": {
          const start = new Date(formData.startDateTime);
          const hours = parseInt(formData.durationHours || "0", 10) || 0;
          const end = new Date(start.getTime() + hours * 60 * 60 * 1000);
          const title = `${formData.eventName || "イベント"}＠${formData.location || ""}`.trim();
          newEvent = { id, type: "LiveEvent", allDay: false, start, end, title };

          body = {
            title,
            start: start.toISOString(),
            end: end.toISOString(),
            location: formData.location
              ? { name: formData.location, latitude: 0, longitude: 0, address: "" }
              : null,
            durationHours: hours,
          };
          apiUrl += "/api/events/live-event";
          break;
        }
      }
    } catch (e) {
      console.error("日付変換エラー", e);
      return;
    }

    if (newEvent && body && apiUrl) {
      // カレンダーに表示
      setEvents((prev) => [...prev, newEvent]);
      setDate(newEvent.start);
      resetForm(selectedType);

      // バックエンド送信
      try {
        const res = await fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
        if (!res.ok) {
          console.error("イベント作成エラー", await res.text());
        }
      } catch (e) {
        console.error("ネットワークエラー", e);
      }
    }
  };

  return (
    <div style={{ height: "900px", padding: "16px" }}>
      <h1 className="text-2xl font-bold mb-4">アイドルスケジュール</h1>

      {/* 種別選択 */}
      <div className="flex gap-2 mb-4">
        <label className="font-semibold">種別選択</label>
        <select
          className="border rounded p-1"
          value={selectedType}
          onChange={(e) => {
            const type = e.target.value as BaseEvent["type"];
            setSelectedType(type);
            resetForm(type);
          }}
        >
          <option value="">選択してください</option>
          <option value="TicketLottery">チケット当落予定</option>
          <option value="PaymentDeadline">支払期限</option>
          <option value="Release">リリース日</option>
          <option value="LiveEvent">イベント</option>
        </select>
      </div>
      {/* TicketLottery フォーム */}
      {selectedType === "TicketLottery" && (
        <div className="flex flex-col gap-2 mb-4">
          <label className="font-semibold">公演名</label>
          <input
            placeholder="例：乃木坂46 〇〇ツアー"
            className="border rounded p-2"
            value={formData.performanceName || ""}
            onChange={(e) => setFormData({ ...formData, performanceName: e.target.value })}
          />

          <label className="font-semibold">当落発表日時</label>
          <input
            type="datetime-local"
            className="border rounded p-2"
            value={formData.announcementDate || defaultDateTime}
            onChange={(e) => setFormData({ ...formData, announcementDate: e.target.value })}
          />

          <label className="font-semibold">応募媒体</label>
          <input
            placeholder="例：楽天、チケットぴあ"
            className="border rounded p-2"
            value={formData.media || ""}
            onChange={(e) => setFormData({ ...formData, media: e.target.value })}
          />

          <label className="font-semibold">発表期間（時間）</label>
          <input
            type="number"
            placeholder="例：24"
            className="border rounded p-2"
            value={formData.durationHours || ""}
            onChange={(e) => setFormData({ ...formData, durationHours: e.target.value })}
          />
        </div>
      )}

      {/* PaymentDeadline フォーム */}
      {selectedType === "PaymentDeadline" && (
        <div className="flex flex-col gap-2 mb-4">
          <label className="font-semibold">公演名/イベント名</label>
          <input
            placeholder="例：〇〇ライブ"
            className="border rounded p-2"
            value={formData.performanceOrEvent || ""}
            onChange={(e) => setFormData({ ...formData, performanceOrEvent: e.target.value })}
          />

          <label className="font-semibold">支払期限日</label>
          <input
            type="date"
            className="border rounded p-2"
            value={formData.paymentDate || defaultDate}
            onChange={(e) => setFormData({ ...formData, paymentDate: e.target.value })}
          />

          <label className="font-semibold">支払方法</label>
          <input
            placeholder="例：クレジットカード、銀行振込"
            className="border rounded p-2"
            value={formData.paymentMethod || ""}
            onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
          />
        </div>
      )}

      {/* Release フォーム */}
      {selectedType === "Release" && (
        <div className="flex flex-col gap-2 mb-4">
          <label className="font-semibold">タイトル</label>
          <input
            placeholder="例：ニューシングル"
            className="border rounded p-2"
            value={formData.title || ""}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />

          <label className="font-semibold">種別</label>
          <select
            className="border rounded p-2"
            value={formData.category || ""}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          >
            <option value="">選択してください</option>
            <option value="CD">CD</option>
            <option value="Blu-ray">Blu-ray</option>
            <option value="PhotoBook">写真集</option>
          </select>

          <label className="font-semibold">発売日</label>
          <input
            type="date"
            className="border rounded p-2"
            value={formData.releaseDate || defaultDate}
            onChange={(e) => setFormData({ ...formData, releaseDate: e.target.value })}
          />
        </div>
      )}

      {/* LiveEvent フォーム */}
      {selectedType === "LiveEvent" && (
        <div className="flex flex-col gap-2 mb-4">
          <label className="font-semibold">イベント名</label>
          <input
            placeholder="例：〇〇ライブ"
            className="border rounded p-2"
            value={formData.eventName || ""}
            onChange={(e) => setFormData({ ...formData, eventName: e.target.value })}
          />

          <label className="font-semibold">場所</label>
          <input
            placeholder="例：東京ドーム"
            className="border rounded p-2"
            value={formData.location || ""}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          />

          <label className="font-semibold">開始日時</label>
          <input
            type="datetime-local"
            className="border rounded p-2"
            value={formData.startDateTime || defaultDateTime}
            onChange={(e) => setFormData({ ...formData, startDateTime: e.target.value })}
          />

          <label className="font-semibold">イベント期間（時間）</label>
          <input
            type="number"
            placeholder="例：2"
            className="border rounded p-2"
            value={formData.durationHours || ""}
            onChange={(e) => setFormData({ ...formData, durationHours: e.target.value })}
          />
        </div>
      )}

      {/* 追加ボタン */}
      <button
        className="bg-blue-500 text-white px-3 py-1 rounded mb-4"
        onClick={handleAddEvent}
        disabled={!selectedType}
      >
        追加
      </button>

      <Calendar<BaseEvent>
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        date={date}
        view={view as any}
        onNavigate={(newDate: Date | string) => setDate(new Date(newDate))}
        onView={(newView: string) => setView(newView)}
        views={["month", "week", "day", "agenda"]}
        style={{ height: 600 }}
        eventPropGetter={(event) => ({
          style: {
            backgroundColor: eventColors[event.type],
            color: "white",
            borderRadius: 4,
            padding: "2px 4px",
          },
        })}
      />
    </div>
  );
}
