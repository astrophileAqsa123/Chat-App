import { useEffect, useRef } from "react";
import { Users } from "lucide-react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import GroupChatHeader from "./GroupChatHeader";
import MessageInput from "./MessageInput";
import MessageSkeleton from "./skeleton/MessageSkeleton";
import NoChatSelected from "./NoChatSelected";
import { formatMessageTime } from "../lib/utils";

const GroupChatContainer = () => {
  const {
    messages,
    getGroupMessages,
    isMessagesLoading,
    selectedGroup,
    subscribeToMessages,
    unsubscribeFromMessages,
  } = useChatStore();
  const { authUser } = useAuthStore();
  const messageEndRef = useRef(null);

  useEffect(() => {
    if (selectedGroup) {
      getGroupMessages(selectedGroup._id);
    }

    subscribeToMessages();

    return () => unsubscribeFromMessages();
  }, [selectedGroup?._id]);

  useEffect(() => {
    if (messageEndRef.current && messages) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  if (!selectedGroup) {
    return (
      <NoChatSelected
        icon={Users}
        title="Pick a group to get started"
        description="Choose a group from the list to read and send messages."
      />
    );
  }

  return (
    // Full-screen on phones, regular panel from md up
    <section
      aria-label={`Group ${selectedGroup.name}`}
      className="fixed inset-x-0 top-0 z-50 flex h-dvh flex-col bg-base-100 md:static md:z-auto md:h-auto md:min-h-0 md:min-w-0 md:flex-1"
    >
      <GroupChatHeader />

      {isMessagesLoading ? (
        <MessageSkeleton />
      ) : (
        <div className="min-h-0 flex-1 space-y-2 overflow-y-auto px-3 py-4 sm:px-5">
          {messages.length === 0 && (
            <p className="py-10 text-center text-sm text-base-content/60">
              No messages yet. Start the conversation.
            </p>
          )}

          {messages.map((message) => {
            // senderId can be a populated object ({ _id, fullName, profilePic }) or a plain id
            const sender =
              message.senderId && typeof message.senderId === "object"
                ? message.senderId
                : { _id: message.senderId };
            const isOwn = sender._id === authUser._id;

            return (
              <div
                key={message._id}
                className={`flex items-end gap-2 ${isOwn ? "justify-end" : "justify-start"}`}
              >
                {!isOwn && (
                  <img
                    src={sender.profilePic?.trim() || "/avatar1.png"}
                    alt=""
                    className="size-8 shrink-0 rounded-full object-cover"
                  />
                )}

                <div
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2 sm:max-w-[70%] ${
                    isOwn
                      ? "rounded-br-md bg-primary text-primary-content"
                      : "rounded-bl-md bg-base-content/10"
                  }`}
                >
                  {!isOwn && sender.fullName && (
                    <p className="mb-0.5 text-xs font-semibold text-base-content/70">
                      {sender.fullName}
                    </p>
                  )}
                  {message.image && (
                    <img
                      src={message.image}
                      alt="Attachment"
                      className="mb-1.5 max-h-72 w-full max-w-[240px] rounded-xl object-cover"
                    />
                  )}
                  {message.text && (
                    <p className="text-[15px] leading-snug break-words whitespace-pre-wrap">
                      {message.text}
                    </p>
                  )}
                  <time className="mt-1 block text-right text-[11px] opacity-70 tabular-nums">
                    {formatMessageTime(message.createdAt)}
                  </time>
                </div>
              </div>
            );
          })}
          <div ref={messageEndRef} />
        </div>
      )}

      <MessageInput />
    </section>
  );
};

export default GroupChatContainer;
