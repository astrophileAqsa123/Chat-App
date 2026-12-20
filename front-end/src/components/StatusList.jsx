import { useEffect, useState } from "react";
import { ArrowLeft, Heart, Pencil } from "lucide-react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import { useModalStore } from "../store/useModalStore.js";
import { axiosInstance } from "../lib/axios";
import WriteStatus from "./WriteStatus.jsx";

const LikeButton = ({ liked, count, onClick }) => (
  <button
    onClick={onClick}
    className="btn btn-ghost btn-sm gap-1.5"
    aria-label={liked ? "Unlike status" : "Like status"}
    aria-pressed={liked}
  >
    <Heart className={`size-[18px] ${liked ? "fill-error text-error" : ""}`} />
    <span className="tabular-nums">{count}</span>
  </button>
);

const StatusList = () => {
  const { statuses, fetchStatuses } = useChatStore();
  const { authUser } = useAuthStore();
  const openStatusModal = useModalStore((state) => state.openStatusModal);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [localStatuses, setLocalStatuses] = useState([]);

  useEffect(() => {
    const loadStatuses = async () => {
      await fetchStatuses();
    };
    loadStatuses();
  }, [fetchStatuses]);

  useEffect(() => {
    setLocalStatuses(statuses);
  }, [statuses]);

  const toggleLike = async (statusId) => {
    try {
      const updated = await axiosInstance.put(`/status/${statusId}/like`);
      setLocalStatuses((prev) =>
        prev.map((s) => (s._id === statusId ? { ...s, likes: updated.data.likes } : s))
      );
    } catch (err) {
      console.error("Failed to like status", err);
    }
  };

  // Keep the detail view in sync with like changes
  const current = selectedStatus
    ? localStatuses.find((s) => s._id === selectedStatus._id) || selectedStatus
    : null;

  return (
    <div className="min-h-dvh bg-base-200 pt-14 pb-14 md:pt-16 md:pb-0">
      <div className="mx-auto w-full max-w-xl px-4 py-6">
        {current ? (
          <article className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm sm:p-6">
            <button onClick={() => setSelectedStatus(null)} className="btn btn-ghost btn-sm -ml-2 gap-1.5">
              <ArrowLeft className="size-4" />
              All statuses
            </button>

            <div className="mt-5 flex items-center gap-3">
              <img
                src={current.user.profilePic?.trim() || "/avatar1.png"}
                alt=""
                className="size-12 rounded-full object-cover"
              />
              <h3 className="font-semibold">{current.user.fullName}</h3>
            </div>

            <p className="mt-6 text-xl leading-relaxed break-words whitespace-pre-wrap">
              {current.text}
            </p>

            <div className="mt-6 flex justify-end">
              <LikeButton
                liked={current.likes?.includes(authUser._id)}
                count={current.likes?.length || 0}
                onClick={() => toggleLike(current._id)}
              />
            </div>
          </article>
        ) : (
          <>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="text-xl font-semibold tracking-tight">Statuses</h2>
              <button onClick={openStatusModal} className="btn btn-primary btn-sm gap-1.5">
                <Pencil className="size-4" />
                New status
              </button>
            </div>

            {localStatuses.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-base-300 bg-base-100 px-6 py-14 text-center">
                <p className="font-medium">No statuses yet</p>
                <p className="mt-1 text-sm text-base-content/60">
                  Post an update and your contacts will see it here.
                </p>
              </div>
            ) : (
              <ul className="space-y-2">
                {localStatuses.map((status) => (
                  <li
                    key={status._id}
                    className="flex items-center gap-1 rounded-2xl border border-base-300 bg-base-100 p-2 pr-1"
                  >
                    <button
                      onClick={() => setSelectedStatus(status)}
                      className="flex min-w-0 flex-1 items-center gap-3 rounded-xl p-2 text-left transition-colors hover:bg-base-200"
                    >
                      <img
                        src={status.user.profilePic?.trim() || "/avatar1.png"}
                        alt=""
                        className="size-11 shrink-0 rounded-full object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-medium">{status.user.fullName}</p>
                        <p className="line-clamp-2 text-sm text-base-content/70">{status.text}</p>
                      </div>
                    </button>

                    <LikeButton
                      liked={status.likes?.includes(authUser._id)}
                      count={status.likes?.length || 0}
                      onClick={() => toggleLike(status._id)}
                    />
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>

      <WriteStatus />
    </div>
  );
};

export default StatusList;
