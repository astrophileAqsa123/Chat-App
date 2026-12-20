import { useEffect, useRef, useState } from "react";
import { ArrowLeft, LogOut, MoreVertical, UserMinus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import RemoveMembersModal from "./RemoveMembersModal.jsx";
import { axiosInstance } from "../lib/axios";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";

export default function GroupChatHeader() {
  const { authUser } = useAuthStore();
  const { selectedGroup, setSelectedGroup } = useChatStore();
  const [showRemoveModal, setShowRemoveModal] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef();

  const handleExitGroup = async () => {
    if (!selectedGroup || !authUser) return;

    const confirmExit = window.confirm("Are you sure you want to exit this group?");
    if (!confirmExit) return;

    try {
      await axiosInstance.put("/groups/exit", {
        groupId: selectedGroup._id,
        userId: authUser._id,
      });

      toast.success("You exited the group");
      setSelectedGroup(null);
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to exit group");
    }
    window.location.reload();
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!selectedGroup) return null;

  const memberCount = selectedGroup.members?.length || 0;
  const menuItem =
    "flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm transition-colors";

  return (
    <header className="flex h-16 shrink-0 items-center gap-2 border-b border-base-300 bg-base-100 px-2 sm:px-4">
      {/* Back (phones) */}
      <button
        onClick={() => setSelectedGroup(null)}
        className="btn btn-ghost btn-circle btn-sm md:hidden"
        aria-label="Back to groups"
      >
        <ArrowLeft className="size-5" />
      </button>

      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary font-semibold text-primary-content">
        {selectedGroup.name.charAt(0).toUpperCase()}
      </span>

      <div className="min-w-0 flex-1">
        <h2 className="truncate leading-tight font-semibold">{selectedGroup.name}</h2>
        <p className="text-xs text-base-content/60">
          {memberCount} {memberCount === 1 ? "member" : "members"}
        </p>
      </div>

      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="btn btn-ghost btn-circle btn-sm"
          aria-label="Group options"
          aria-expanded={dropdownOpen}
        >
          <MoreVertical className="size-5" />
        </button>

        {dropdownOpen && (
          <div
            role="menu"
            className="absolute top-full right-0 z-50 mt-1 w-52 overflow-hidden rounded-xl border border-base-300 bg-base-100 py-1 shadow-lg"
          >
            {selectedGroup.admin === authUser._id && (
              <button
                role="menuitem"
                onClick={() => {
                  setShowRemoveModal(true);
                  setDropdownOpen(false);
                }}
                className={`${menuItem} hover:bg-base-200`}
              >
                <UserMinus className="size-4" /> Remove members
              </button>
            )}
            <button
              role="menuitem"
              onClick={handleExitGroup}
              className={`${menuItem} text-error hover:bg-error/10`}
            >
              <LogOut className="size-4" /> Exit group
            </button>
          </div>
        )}
      </div>

      <RemoveMembersModal
        isOpen={showRemoveModal}
        onClose={() => setShowRemoveModal(false)}
        group={selectedGroup}
      />
    </header>
  );
}
