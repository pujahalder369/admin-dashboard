"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Bell,
  Check,
  CheckCheck,
  Trash2,
  Search,
  Clock,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FilterType, NotificationItem } from "@/components/Type/type";
import {
  initialNotifications,
  notificationStyles,
} from "@/components/data/NotificationsData";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("adminNotifications");
    if (saved) {
      try {
        setNotifications(JSON.parse(saved));
      } catch {
        setNotifications(initialNotifications);
      }
    } else {
      setNotifications(initialNotifications);
      localStorage.setItem(
        "adminNotifications",
        JSON.stringify(initialNotifications),
      );
    }
    setLoading(false);
  }, []);

  const updateNotifications = (data: NotificationItem[]) => {
    setNotifications(data);
    localStorage.setItem("adminNotifications", JSON.stringify(data));
  };

  const totalCount = notifications.length;
  const unreadCount = notifications.filter((item) => !item.read).length;
  const readCount = notifications.filter((item) => item.read).length;
  const filteredNotifications = useMemo(() => {
    return notifications
      .filter((item) => {
        if (activeFilter === "unread") return !item.read;
        if (activeFilter === "read") return item.read;
        return true;
      })
      .filter((item) => {
        const searchText = search.toLowerCase();
        return (
          item.title.toLowerCase().includes(searchText) ||
          item.message.toLowerCase().includes(searchText)
        );
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [notifications, activeFilter, search]);

  const toggleRead = (id: string) => {
    const updated = notifications.map((item) =>
      item.id === id ? { ...item, read: !item.read } : item,
    );
    updateNotifications(updated);
  };

  const markAllAsRead = () => {
    const updated = notifications.map((item) => ({
      ...item,
      read: true,
    }));
    updateNotifications(updated);
  };

  const deleteNotification = (id: string) => {
    const updated = notifications.filter((item) => item.id !== id);
    updateNotifications(updated);
  };

  const clearAll = () => {
    updateNotifications([]);
  };

  const getRelativeTime = (date: string) => {
    const difference = Date.now() - new Date(date).getTime();
    const minutes = Math.floor(difference / (1000 * 60));
    const hours = Math.floor(difference / (1000 * 60 * 60));
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes} min ago`;
    if (hours < 24) return `${hours} hours ago`;
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days} days ago`;
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="p-6 text-sm text-slate-500">Loading notifications...</div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-3xl font-bold text-slate-800">Notifications</h2>
            {unreadCount > 0 && (
              <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-semibold text-red-600">
                {unreadCount} New
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Stay updated with your dashboard activities.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className='cursor-pointer'
          >
            <CheckCheck size={16} className="mr-2" />
            Mark all as read
          </Button>
          <Button
            variant="destructive"
            onClick={clearAll}
            disabled={totalCount === 0}
            className='cursor-pointer'
          >
            <Trash2 size={16} />
            Clear all
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-xl border-2 border-gray-300 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-slate-700">Total Notifications</p>
            <Bell size={20} className="text-blue-600" />
          </div>
          <h2 className="mt-3 text-3xl font-bold text-slate-800">
            {totalCount}
          </h2>
        </div>
        <div className="rounded-xl border-2 border-gray-300 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-slate-700">Unread</p>
            <Mail size={20} className="text-orange-500" />
          </div>

          <h2 className="mt-3 text-3xl font-bold text-orange-500">
            {unreadCount}
          </h2>
        </div>
        <div className="rounded-xl border-2 border-gray-300 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-slate-700">Read</p>
            <CheckCheck size={20} className="text-green-600" />
          </div>

          <h2 className="mt-3 text-3xl font-bold text-green-600">
            {readCount}
          </h2>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border-2 border-gray-300 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-b-gray-300 p-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { key: "all", label: "All", count: totalCount },
                { key: "unread", label: "Unread", count: unreadCount },
                { key: "read", label: "Read", count: readCount },
              ] as const
            ).map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  activeFilter === filter.key
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {filter.label}
                <span className="ml-2 opacity-75">{filter.count}</span>
              </button>
            ))}
          </div>
          <div className="relative w-full lg:max-w-xs">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search notifications..."
              className="pl-10 border-gray-400 h-9"
            />
          </div>
        </div>
        <div>
          {filteredNotifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
              <div className="rounded-full bg-slate-100 p-5">
                <Bell size={32} className="text-slate-400" />
              </div>
              <h3 className="mt-4 font-semibold text-slate-700">
                No notifications found
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                {search
                  ? "Try another search keyword."
                  : "You are all caught up!"}
              </p>
            </div>
          ) : (
            filteredNotifications.map((item) => {
              const style = notificationStyles[item.type];
              const Icon = style.icon;

              return (
                <div
                  key={item.id}
                  className={`group flex flex-col gap-4 border-b border-b-gray-300 p-4 transition hover:bg-slate-50 sm:flex-row sm:items-start ${
                    !item.read ? "bg-blue-50/40" : "bg-white"
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${style.color}`}
                  >
                    <Icon size={21} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-slate-800">
                        {item.title}
                      </h3>
                      {!item.read && (
                        <span className="h-2 w-2 rounded-full bg-blue-600" />
                      )}
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500">
                        {style.label}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {item.message}
                    </p>
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-400">
                      <Clock size={13} />
                      {getRelativeTime(item.date)}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleRead(item.id)}
                    >
                      {item.read ? (
                        <>
                          <Mail size={14} className="mr-1.5" />
                          Unread
                        </>
                      ) : (
                        <>
                          <Check size={14} className="mr-1.5" />
                          Read
                        </>
                      )}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-red-500 hover:bg-red-50 hover:text-red-600"
                      onClick={() => deleteNotification(item.id)}
                      aria-label="Delete notification"
                    >
                      <Trash2 size={17} />
                    </Button>
                  </div>
                </div>
              );
            })
          )}
        </div>
        {filteredNotifications.length > 0 && (
          <div className="bg-slate-50 px-4 py-3 text-center text-xs text-slate-400">
            Showing {filteredNotifications.length} of {totalCount} notifications
          </div>
        )}
      </div>
    </div>
  );
}
