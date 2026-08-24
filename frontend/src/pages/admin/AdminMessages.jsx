import { useEffect, useState } from "react";
import {
  Mail,
  CheckCircle2,
  Clock,
  RefreshCw,
  Eye,
  MessageSquare,
} from "lucide-react";
import api from "../../api/api";

function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // INITIAL LOAD

  useEffect(() => {
    let isMounted = true;

    const loadInitialMessages = async () => {
      try {
        const response = await api.get("/contact/admin");

        if (!isMounted) return;

        const data = response.data;

        setMessages(Array.isArray(data?.messages) ? data.messages : []);

        setError("");
      } catch (err) {
        console.error("FETCH CONTACT MESSAGES ERROR:", err);

        if (!isMounted) return;

        setError(
          err.response?.data?.message || "Failed to load contact messages."
        );
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadInitialMessages();

    return () => {
      isMounted = false;
    };
  }, []);

  // REFRESH

  const handleRefresh = async () => {
    try {
      setRefreshing(true);
      setError("");

      const response = await api.get("/contact/admin");

      const data = response.data;

      setMessages(Array.isArray(data?.messages) ? data.messages : []);
    } catch (err) {
      console.error("REFRESH CONTACT MESSAGES ERROR:", err);

      setError(
        err.response?.data?.message || "Failed to refresh contact messages."
      );
    } finally {
      setRefreshing(false);
    }
  };

  // MARK AS READ

  const markAsRead = async (id) => {
    try {
      const response = await api.put(`/contact/admin/${id}/read`);

      const updatedMessage = response.data?.message;

      if (updatedMessage) {
        setMessages((previousMessages) =>
          previousMessages.map((item) =>
            item._id === id ? updatedMessage : item
          )
        );
      }
    } catch (err) {
      console.error("MARK MESSAGE READ ERROR:", err);

      alert(err.response?.data?.message || "Failed to mark message as read.");
    }
  };

  // COUNTS

  const unreadCount = messages.filter((message) => !message.isRead).length;

  const readCount = messages.filter((message) => message.isRead).length;

  // DATE FORMAT

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleString("en-NP", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <div className="min-h-screen">
      {/* HEADER */}
      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-3">
            <span className="h-px w-8 bg-[#c99a68]" />

            <p className="text-[10px] font-bold tracking-[0.25em] text-[#a8895e] uppercase">
              Customer Support
            </p>
          </div>

          <h1 className="text-3xl font-black tracking-tight text-gray-950">
            Contact Messages
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage messages received from your customers.
          </p>
        </div>

        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="flex items-center justify-center gap-2 rounded-xl bg-gray-950 px-5 py-3 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw size={15} className={refreshing ? "animate-spin" : ""} />

          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* STATS */}
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">
                Total Messages
              </p>

              <p className="mt-2 text-3xl font-black text-gray-950">
                {messages.length}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100">
              <MessageSquare size={20} className="text-gray-700" />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-orange-100 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold tracking-widest text-orange-500 uppercase">
                Unread
              </p>

              <p className="mt-2 text-3xl font-black text-gray-950">
                {unreadCount}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50">
              <Clock size={20} className="text-orange-500" />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-green-100 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold tracking-widest text-green-600 uppercase">
                Read
              </p>

              <p className="mt-2 text-3xl font-black text-gray-950">
                {readCount}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50">
              <CheckCircle2 size={20} className="text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* LOADING */}
      {loading ? (
        <div className="flex min-h-80 items-center justify-center rounded-2xl border border-gray-200 bg-white">
          <div className="text-center">
            <RefreshCw
              size={28}
              className="mx-auto animate-spin text-gray-400"
            />

            <p className="mt-3 text-sm text-gray-500">Loading messages...</p>
          </div>
        </div>
      ) : messages.length === 0 ? (
        /* EMPTY */
        <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white px-6 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
            <Mail size={25} className="text-gray-400" />
          </div>

          <h3 className="mt-5 text-lg font-bold text-gray-900">
            No messages yet
          </h3>

          <p className="mt-2 max-w-sm text-sm text-gray-500">
            Messages submitted through the Contact Us form will appear here.
          </p>
        </div>
      ) : (
        /* MESSAGE LIST */
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message._id}
              className={`rounded-2xl border bg-white p-5 transition ${
                message.isRead
                  ? "border-gray-200"
                  : "border-[#c99a68]/40 shadow-sm"
              }`}
            >
              <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {!message.isRead && (
                      <span className="rounded-full bg-orange-100 px-2.5 py-1 text-[9px] font-bold tracking-wider text-orange-600 uppercase">
                        New
                      </span>
                    )}

                    {message.isRead && (
                      <span className="rounded-full bg-green-100 px-2.5 py-1 text-[9px] font-bold tracking-wider text-green-600 uppercase">
                        Read
                      </span>
                    )}

                    <span className="text-[10px] text-gray-400">
                      {formatDate(message.createdAt)}
                    </span>
                  </div>

                  <h2 className="mt-3 text-lg font-bold text-gray-950">
                    {message.subject}
                  </h2>

                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-gray-500">
                    <span>
                      <strong className="text-gray-700">From:</strong>{" "}
                      {message.name}
                    </span>

                    <span>
                      <strong className="text-gray-700">Email:</strong>{" "}
                      {message.email}
                    </span>
                  </div>

                  <div className="mt-5 rounded-xl bg-gray-50 p-4">
                    <p className="text-sm leading-7 whitespace-pre-wrap text-gray-600">
                      {message.message}
                    </p>
                  </div>
                </div>

                {!message.isRead && (
                  <button
                    onClick={() => markAsRead(message._id)}
                    className="flex shrink-0 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-xs font-bold text-gray-700 transition hover:border-gray-950 hover:bg-gray-950 hover:text-white"
                  >
                    <Eye size={15} />
                    Mark as Read
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminMessages;
