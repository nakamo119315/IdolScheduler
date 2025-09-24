// src/components/ScheduleCalendar.tsx
import { useState } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";

const localizer = momentLocalizer(moment);

type BaseEvent = {
  id: string;
  type: "TicketLottery" | "PaymentDeadline" | "Release" | "LiveEvent";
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
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [date, setDate] = useState<Date>(new Date());
  const [view, setView] = useState<string>("month");

  // 今日の日付・日時（日本時間）
  const today = new Date(Date.now() + 9 * 60 * 60 * 1000);
  const defaultDate = today.toISOString().slice(0, 10);
  const defaultDateTime = today.toISOString().slice(0, 14) + "00";

  /** 種別ごとのフォーム初期化 */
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

  /** イベント追加 */
  const handleAddEvent = () => {
    if (!selectedType) return;
    const id = `${Date.now()}`;
    let newEvent: BaseEvent | null = null;

    try {
      switch (selectedType) {
        case "TicketLottery": {
          const start = new Date(formData.announcementDate);
          const hours = parseInt(formData.durationHours || "0", 10) || 0;
          const end = new Date(start.getTime() + hours * 60 * 60 * 1000);
          const title = `${formData.performanceName || "当落"}（${formData.media || ""}）`.trim();
          newEvent = { id, type: "TicketLottery", allDay: false, start, end, title };
          break;
        }
        case "PaymentDeadline": {
          const d = new Date(formData.paymentDate);
          const start = new Date(d.getFullYear(), d.getMonth(), d.getDate());
          const end = start;
          const title = `${formData.performanceOrEvent || "支払期限"}（${formData.paymentMethod || ""}）`.trim();
          newEvent = { id, type: "PaymentDeadline", allDay: true, start, end, title };
          break;
        }
        case "Release": {
          const d = new Date(formData.releaseDate);
          const start = new Date(d.getFullYear(), d.getMonth(), d.getDate());
          const end = start;
          const title = `${formData.title || "リリース"}（${formData.category || ""}）`.trim();
          newEvent = { id, type: "Release", allDay: true, start, end, title };
          break;
        }
        case "LiveEvent": {
          const start = new Date(formData.startDateTime);
          const hours = parseInt(formData.durationHours || "0", 10) || 0;
          const end = new Date(start.getTime() + hours * 60 * 60 * 1000);
          const title = `${formData.eventName || "イベント"}＠${formData.location || ""}`.trim();
          newEvent = { id, type: "LiveEvent", allDay: false, start, end, title };
          break;
        }
      }
    } catch (e) {
      console.error("日付変換エラー", e);
      return;
    }

    if (newEvent) {
      setEvents((prev) => [...prev, newEvent]);
      setDate(newEvent.start);
      resetForm(selectedType);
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

      {/* カレンダー */}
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
