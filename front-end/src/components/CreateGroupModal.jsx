import { useState, useEffect } from "react";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { useAuthStore } from "../store/useAuthStore";
import Modal from "./Modal.jsx";

const CreateGroupModal = ({ isOpen, onClose }) => {
  const [groupName, setGroupName] = useState("");
  const [users, setUsers] = useState([]);
  const [selectedMembers, setSelectedMembers] = useState([]);
  const { authUser } = useAuthStore();

  const admin = authUser;

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await axiosInstance.get("/messages/users");
        setUsers(res.data);
      } catch (error) {
        toast.error("Failed to fetch users");
      }
    }

    if (isOpen) fetchUsers();
  }, [isOpen]);

  const handleToggleMember = (userId) => {
    setSelectedMembers((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!authUser?._id) return toast.error("User not authenticated");

    if (!groupName || selectedMembers.length === 0)
      return toast.error("Please enter group name and select members");

    const updatedMembers = [...new Set([...selectedMembers, authUser._id])];

    if (updatedMembers.length < 2) return toast.error("At least 2 members required");
    if (updatedMembers.length > 30) return toast.error("Max 30 members allowed");

    try {
      await axiosInstance.post("/groups/create", {
        name: groupName,
        members: updatedMembers,
        admin: admin,
      });
      toast.success("Group created!");
      setGroupName("");
      setSelectedMembers([]);
      onClose();
      window.location.reload();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create a group">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="group-name" className="text-sm font-medium">
            Group name
          </label>
          <input
            id="group-name"
            type="text"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            placeholder="Weekend plans"
            className="input w-full text-base"
            required
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">Members</span>
            <span className="text-base-content/60">{selectedMembers.length} of 30 selected</span>
          </div>
          <div className="max-h-52 overflow-y-auto rounded-xl border border-base-300 p-1">
            {users.map((user) => (
              <label
                key={user._id}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-base-200"
              >
                <input
                  type="checkbox"
                  className="checkbox checkbox-primary checkbox-sm"
                  checked={selectedMembers.includes(user._id)}
                  onChange={() => handleToggleMember(user._id)}
                />
                <span className="truncate">{user.email}</span>
              </label>
            ))}
            {users.length === 0 && (
              <p className="px-3 py-6 text-center text-sm text-base-content/60">
                Add a contact first to start a group.
              </p>
            )}
          </div>
        </div>

        <button type="submit" className="btn btn-primary w-full">
          Create group
        </button>
      </form>
    </Modal>
  );
};

export default CreateGroupModal;
