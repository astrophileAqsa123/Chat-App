import { ArrowLeft, X } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";

const ChatHeader = () => {
  const { selectedUser, setSelectedUser } = useChatStore();
  const { onlineUsers } = useAuthStore();
  const isOnline = onlineUsers.includes(selectedUser._id);

  return (
    <header className="flex h-16 shrink-0 items-center gap-2 border-b border-base-300 bg-base-100 px-2 sm:px-4">
      {/* Back (phones) */}
      <button
        onClick={() => setSelectedUser(null)}
        className="btn btn-ghost btn-circle btn-sm md:hidden"
        aria-label="Back to chats"
      >
        <ArrowLeft className="size-5" />
      </button>

      <div className="relative shrink-0">
        <img
          src={selectedUser.profilePic?.trim() || "/avatar1.png"}
          alt=""
          className="size-10 rounded-full object-cover"
        />
        {isOnline && (
          <span className="absolute right-0 bottom-0 size-3 rounded-full bg-success ring-2 ring-base-100" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="truncate leading-tight font-semibold">{selectedUser.fullName}</h3>
        <p className={`text-xs ${isOnline ? "text-success" : "text-base-content/60"}`}>
          {isOnline ? "Online" : "Offline"}
        </p>
      </div>

      {/* Close (desktop) */}
      <button
        onClick={() => setSelectedUser(null)}
        className="btn btn-ghost btn-circle btn-sm hidden md:inline-flex"
        aria-label="Close chat"
      >
        <X className="size-5" />
      </button>
    </header>
  );
};

export default ChatHeader;
