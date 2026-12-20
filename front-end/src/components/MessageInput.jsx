import { useRef, useState } from "react";
import { ImagePlus, Send, X } from "lucide-react";
import toast from "react-hot-toast";
import { useChatStore } from "../store/useChatStore";

const MessageInput = () => {
  const [text, setText] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  const { selectedUser, selectedGroup, sendMessage, sendGroupMessage } = useChatStore();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return; // dialog was cancelled
    if (!file.type?.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!text.trim() && !imagePreview) return;

    const messageData = {
      text: text.trim(),
      image: imagePreview,
    };

    try {
      if (selectedGroup) {
        await sendGroupMessage(selectedGroup._id, messageData);
      } else if (selectedUser) {
        await sendMessage(messageData);
      } else {
        toast.error("Please select a user or group");
        return;
      }

      setText("");
      setImagePreview(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  return (
    <div className="shrink-0 border-t border-base-300 bg-base-100 px-3 py-3 sm:px-4">
      {imagePreview && (
        <div className="relative mb-3 inline-block">
          <img
            src={imagePreview}
            alt="Preview"
            className="size-16 rounded-xl border border-base-300 object-cover"
          />
          <button
            onClick={removeImage}
            className="btn btn-circle btn-xs absolute -top-2 -right-2"
            type="button"
            aria-label="Remove image"
          >
            <X className="size-3" />
          </button>
        </div>
      )}

      <form onSubmit={handleSendMessage} className="flex items-center gap-2">
        <input
          type="file"
          accept="image/*"
          className="hidden"
          ref={fileInputRef}
          onChange={handleImageChange}
        />

        <button
          type="button"
          className={`btn btn-ghost btn-circle ${imagePreview ? "text-primary" : "text-base-content/60"}`}
          onClick={() => fileInputRef.current?.click()}
          aria-label="Attach an image"
        >
          <ImagePlus className="size-5" />
        </button>

        <input
          type="text"
          className="input w-full min-w-0 flex-1 rounded-full text-base"
          placeholder="Type a message"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button
          type="submit"
          className="btn btn-primary btn-circle"
          disabled={!text.trim() && !imagePreview}
          aria-label="Send message"
        >
          <Send className="size-[18px]" />
        </button>
      </form>
    </div>
  );
};

export default MessageInput;
