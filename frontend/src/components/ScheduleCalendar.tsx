// src/components/ScheduleCalendar.tsx
import { useState } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "../index.css"; // 先ほどのCSSを読み込んでいることを確認（プロジェクト構成でパス調整）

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

  // カレンダーを制御
  const [date, setDate] = useState<Date>(new Date());
  const [view, setView] = useState<string>("month");

  const resetForm = () => setFormData({});

  const handleAddEvent = () => {
    if (!selectedType) return;

    const id = `${Date.now()}`;
    let newEvent: BaseEvent | null = null;

    try {
      switch (selectedType) {
        case "TicketLottery": {
          const start = formData.announcementDate ? new Date(formData.announcementDate) : new Date();
          const hours = parseInt(formData.durationHours || "0", 10) || 0;
          const end = new Date(start.getTime() + hours * 60 * 60 * 1000);
          const title = `${formData.performanceName || "当落"}（${formData.media || ""}）`.trim();

          newEvent = { id, type: "TicketLottery", allDay: false, start, end, title };
          break;
        }

        case "PaymentDeadline": {
          if (!formData.paymentDate) return alert("支払期限日を入力してください");
          const d = new Date(formData.paymentDate);
          const start = new Date(d.getFullYear(), d.getMonth(), d.getDate());
          const end = start;
          const title = `${formData.performanceOrEvent || "支払期限"}（${formData.paymentMethod || ""}）`.trim();

          newEvent = { id, type: "PaymentDeadline", allDay: true, start, end, title };
          break;
        }

        case "Release": {
          if (!formData.releaseDate) return alert("発売日を入力してください");
          const d = new Date(formData.releaseDate);
          const start = new Date(d.getFullYear(), d.getMonth(), d.getDate());
          const end = start;
          const title = `${formData.title || "リリース"}（${formData.category || ""}）`.trim();

          newEvent = { id, type: "Release", allDay: true, start, end, title };
          break;
        }

        case "LiveEvent": {
          if (!formData.startDateTime) return alert("開始日時を入力してください");
          const start = new Date(formData.startDateTime);
          const hours = parseInt(formData.durationHours || "0", 10) || 0;
          const end = new Date(start.getTime() + hours * 60 * 60 * 1000);
          const title = `${formData.eventName || "イベント"}＠${formData.location || ""}`.trim();

          newEvent = { id, type: "LiveEvent", allDay: false, start, end, title };
          break;
        }

        default:
          return;
      }
    } catch (e) {
      console.error("日付変換エラー", e);
      return;
    }

    if (newEvent) {
      setEvents((prev) => [...prev, newEvent]);
      // 追加したイベントの月にカレンダーを移動させる（ユーザ利便）
      setDate(newEvent.start);
      // 新しいイベントが月表示で見やすければ month に切るなど可能:
      // setView("month");
      resetForm();
    }
  };

  return (
    <div style={{ height: "900px", padding: "16px" }}>
      <h1 className="text-2xl font-bold mb-4">アイドルスケジュール</h1>

      {/* 種別選択 */}
      <div className="flex gap-2 mb-2">
        <select
          className="border rounded p-1"
          value={selectedType}
          onChange={(e) => {
            setSelectedType(e.target.value as BaseEvent["type"]);
            resetForm();
          }}
        >
          <option value="">種別を選択</option>
          <option value="TicketLottery">チケット当落予定</option>
          <option value="PaymentDeadline">支払期限</option>
          <option value="Release">リリース日</option>
          <option value="LiveEvent">イベント</option>
        </select>
      </div>

      {/* フォーム */}
      {selectedType === "TicketLottery" && (
        <div className="flex flex-col gap-2 mb-4">
          <input
            placeholder="公演名"
            className="border rounded p-1"
            value={formData.performanceName || ""}
            onChange={(e) => setFormData({ ...formData, performanceName: e.target.value })}
          />
          <input
            type="datetime-local"
            className="border rounded p-1"
            value={formData.announcementDate || ""}
            onChange={(e) => setFormData({ ...formData, announcementDate: e.target.value })}
          />
          <input
            placeholder="応募媒体"
            className="border rounded p-1"
            value={formData.media || ""}
            onChange={(e) => setFormData({ ...formData, media: e.target.value })}
          />
          <input
            type="number"
            placeholder="発表期間（時間）"
            className="border rounded p-1"
            value={formData.durationHours || ""}
            onChange={(e) => setFormData({ ...formData, durationHours: e.target.value })}
          />
        </div>
      )}

      {selectedType === "PaymentDeadline" && (
        <div className="flex flex-col gap-2 mb-4">
          <input
            placeholder="公演名/イベント名"
            className="border rounded p-1"
            value={formData.performanceOrEvent || ""}
            onChange={(e) => setFormData({ ...formData, performanceOrEvent: e.target.value })}
          />
          <input
            type="date"
            className="border rounded p-1"
            value={formData.paymentDate || ""}
            onChange={(e) => setFormData({ ...formData, paymentDate: e.target.value })}
          />
          <input
            placeholder="支払方法"
            className="border rounded p-1"
            value={formData.paymentMethod || ""}
            onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
          />
        </div>
      )}

      {selectedType === "Release" && (
        <div className="flex flex-col gap-2 mb-4">
          <input
            placeholder="タイトル"
            className="border rounded p-1"
            value={formData.title || ""}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />
          <select
            className="border rounded p-1"
            value={formData.category || ""}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          >
            <option value="">種別を選択</option>
            <option value="CD">CD</option>
            <option value="Blu-ray">Blu-ray</option>
            <option value="PhotoBook">写真集</option>
          </select>
          <input
            type="date"
            className="border rounded p-1"
            value={formData.releaseDate || ""}
            onChange={(e) => setFormData({ ...formData, releaseDate: e.target.value })}
          />
        </div>
      )}

      {selectedType === "LiveEvent" && (
        <div className="flex flex-col gap-2 mb-4">
          <input
            placeholder="イベント名"
            className="border rounded p-1"
            value={formData.eventName || ""}
            onChange={(e) => setFormData({ ...formData, eventName: e.target.value })}
          />
          <input
            placeholder="場所"
            className="border rounded p-1"
            value={formData.location || ""}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          />
          <input
            type="datetime-local"
            className="border rounded p-1"
            value={formData.startDateTime || ""}
            onChange={(e) => setFormData({ ...formData, startDateTime: e.target.value })}
          />
          <input
            type="number"
            placeholder="イベント期間（時間）"
            className="border rounded p-1"
            value={formData.durationHours || ""}
            onChange={(e) => setFormData({ ...formData, durationHours: e.target.value })}
          />
        </div>
      )}

      <button
        className="bg-blue-500 text-white px-3 py-1 rounded mb-4"
        onClick={handleAddEvent}
        disabled={!selectedType}
      >
        追加
      </button>

      {/* 制御（コントロール）カレンダー */}
      <Calendar<BaseEvent>
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        date={date}               /* ← ここを制御 */
        view={view as any}        /* ← ここを制御 */
        onNavigate={(newDate: Date | string) => {
          // newDate は Date 型で来るはず。型安全のためキャスト。
          setDate(new Date(newDate as string));
        }}
        onView={(newView: string) => setView(newView)}
        views={["month", "week", "day", "agenda"]}
        style={{ height: 600 }}
        eventPropGetter={(event) => {
          const bgColor = eventColors[event.type] || "#d1d5db";
          return {
            style: {
              backgroundColor: bgColor,
              color: "white",
              borderRadius: 4,
              padding: "2px 4px",
            },
          };
        }}
      />
    </div>
  );
}
