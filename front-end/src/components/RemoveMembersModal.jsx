import { useEffect, useState } from "react";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { useAuthStore } from "../store/useAuthStore";
import Modal from "./Modal.jsx";

const RemoveMembersModal = ({ isOpen, onClose, group }) => {
  const { authUser } = useAuthStore();
  const [members, setMembers] = useState([]);
  const [selectedMembers, setSelectedMembers] = useState([]);

  useEffect(() => {
    const fetchGroupMembers = async () => {
      try {
        const res = await axiosInstance.get("/messages/users");

        const filtered = res.data.filter(
          (user) => group.members.includes(user._id) && user._id !== authUser._id // exclude self
        );

        setMembers(filtered);
      } catch (err) {
        toast.error("Failed to load members");
      }
    };

    if (isOpen) {
      fetchGroupMembers();
      setSelectedMembers([]);
    }
  }, [isOpen, group, authUser]);

  const toggleSelect = (userId) => {
    setSelectedMembers((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]
    );
  };

  const handleRemove = async () => {
    if (selectedMembers.length === 0) {
      toast.error("Select at least one member to remove");
      return;
    }

    try {
      await Promise.all(
        selectedMembers.map((memberId) =>
          axiosInstance.put("/groups/remove-member", {
            groupId: group._id,
            memberId,
            adminId: authUser._id,
          })
        )
      );

      toast.success("Selected members removed");
      onClose();
      window.location.reload();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to remove members");
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Remove members">
      <div className="max-h-60 overflow-y-auto rounded-xl border border-base-300 p-1">
        {members.length === 0 && (
          <p className="px-3 py-6 text-center text-sm text-base-content/60">
            There are no other members to remove.
          </p>
        )}

        {members.map((member) => (
          <label
            key={member._id}
            className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-base-200"
          >
            <input
              type="checkbox"
              className="checkbox checkbox-error checkbox-sm"
              checked={selectedMembers.includes(member._id)}
              onChange={() => toggleSelect(member._id)}
            />
            <span className="truncate">{member.email}</span>
          </label>
        ))}
      </div>

      <button
        onClick={handleRemove}
        disabled={selectedMembers.length === 0}
        className="btn btn-error mt-4 w-full"
      >
        Remove selected
      </button>
    </Modal>
  );
};

export default RemoveMembersModal;
