import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { axiosInstance } from "../lib/axios";
import { useAuthStore } from "../store/useAuthStore";

function CreateGroup() {
  const [groupName, setGroupName] = useState("");
  const [users, setUsers] = useState([]);
  const [selectedMembers, setSelectedMembers] = useState([]);
  const { authUser } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await axiosInstance.get("/messages/users");
        setUsers(res.data);
      } catch (error) {
        toast.error("Failed to fetch users");
      }
    }
    fetchUsers();
  }, []);

  const handleToggleMember = (userId) => {
    if (selectedMembers.includes(userId)) {
      setSelectedMembers(selectedMembers.filter((id) => id !== userId));
    } else {
      setSelectedMembers([...selectedMembers, userId]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!authUser || !authUser._id) {
      toast.error("User not authenticated");
      return;
    }

    if (!groupName || selectedMembers.length === 0) {
      toast.error("Please enter group name and select members");
      return;
    }

    // Add yourself if not already included
    const updatedMembers = [...new Set([...selectedMembers, authUser._id])];

    if (updatedMembers.length < 2) {
      toast.error("Please select at least 2 members");
      return;
    }

    if (updatedMembers.length > 30) {
      toast.error("You can't add more than 30 members");
      return;
    }

    try {
      await axiosInstance.post("/groups/create", {
        name: groupName,
        members: updatedMembers,
      });

      toast.success("Group created successfully!");
      navigate("/");
    } catch (err) {
      toast.error("Failed to create group");
    }
  };

  return (
    <div className="flex min-h-dvh items-center justify-center bg-base-200 px-4 pt-14 pb-14 md:pt-16 md:pb-0">
      <div className="my-6 w-full max-w-md rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">
        <h1 className="text-xl font-semibold">Create a group</h1>
        <p className="mt-1 text-sm text-base-content/60">A group can have up to 30 members.</p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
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
              required
              className="input w-full text-base"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">Members</span>
              <span className="text-base-content/60">{selectedMembers.length} of 30 selected</span>
            </div>
            <div className="max-h-64 overflow-y-auto rounded-xl border border-base-300 p-1">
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
      </div>
    </div>
  );
}

export default CreateGroup;
