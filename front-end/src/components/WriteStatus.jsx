import { useState } from "react";
import { useChatStore } from "../store/useChatStore";
import { useModalStore } from "../store/useModalStore.js";
import Modal from "./Modal.jsx";

const WriteStatus = () => {
  const [text, setText] = useState("");
  const postTextStatus = useChatStore((state) => state.postTextStatus);
  const { isStatusModalOpen, closeStatusModal } = useModalStore();

  const handleSubmit = async () => {
    try {
      if (!text.trim()) return;
      await postTextStatus(text);
      setText("");
      closeStatusModal();
    } catch (err) {
      alert("Failed to post status.");
    }
  };

  return (
    <Modal isOpen={isStatusModalOpen} onClose={closeStatusModal} title="New status">
      <textarea
        className="textarea min-h-28 w-full text-base"
        placeholder="What's on your mind?"
        value={text}
        onChange={(e) => setText(e.target.value)}
        autoFocus
      />

      <div className="mt-4 flex justify-end gap-2">
        <button onClick={closeStatusModal} className="btn btn-ghost">
          Cancel
        </button>
        <button onClick={handleSubmit} disabled={!text.trim()} className="btn btn-primary">
          Post status
        </button>
      </div>
    </Modal>
  );
};

export default WriteStatus;
