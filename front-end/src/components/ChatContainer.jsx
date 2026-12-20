import { useEffect, useRef } from "react";
import { Check, CheckCheck } from "lucide-react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import { formatMessageTime } from "../lib/utils";

import ChatHeader from "./ChatHeader";
import MessageInput from "./MessageInput";
import MessageSkeleton from "./skeleton/MessageSkeleton";

const MessageStatus = ({ status }) => {
  if (status === "sent") return <Check className="size-3.5 opacity-60" aria-label="Sent" />;
  if (status === "delivered")
    return <CheckCheck className="size-3.5 opacity-60" aria-label="Delivered" />;
  if (status === "read") return <CheckCheck className="size-3.5" aria-label="Read" />;
  return null;
};

const ChatContainer = () => {
  const { messages, getMessages, isMessagesLoading, selectedUser } = useChatStore();
  const { authUser } = useAuthStore();
  const messageEndRef = useRef(null);

  useEffect(() => {
    if (selectedUser?._id) {
      getMessages(selectedUser._id);
    }
  }, [selectedUser, getMessages]);

  useEffect(() => {
    if (messageEndRef.current && messages.length > 0) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  return (
    // Full-screen on phones, regular panel from md up
    <section
      aria-label={`Conversation with ${selectedUser.fullName}`}
      className="fixed inset-x-0 top-0 z-50 flex h-dvh flex-col bg-base-100 md:static md:z-auto md:h-auto md:min-h-0 md:min-w-0 md:flex-1"
    >
      <ChatHeader />

      {isMessagesLoading ? (
        <MessageSkeleton />
      ) : (
        <div className="min-h-0 flex-1 space-y-2 overflow-y-auto px-3 py-4 sm:px-5">
          {messages.length === 0 && (
            <p className="py-10 text-center text-sm text-base-content/60">
              No messages yet. Say hello to {selectedUser.fullName}.
            </p>
          )}

          {messages.map((message) => {
            const isOwn = message.senderId === authUser._id;

            return (
              <div
                key={message._id}
                className={`flex ${isOwn ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2 sm:max-w-[70%] ${
                    isOwn
                      ? "rounded-br-md bg-primary text-primary-content"
                      : "rounded-bl-md bg-base-content/10"
                  }`}
                >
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
                  <div className="mt-1 flex items-center justify-end gap-1 text-[11px] opacity-70 tabular-nums">
                    <time>{formatMessageTime(message.createdAt)}</time>
                    {isOwn && <MessageStatus status={message.status} />}
                  </div>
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

export default ChatContainer;
