import { useEffect, useState } from "react";
import { Pencil, UserPlus } from "lucide-react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import { useModalStore } from "../store/useModalStore.js";
import SidebarSkeleton from "./skeleton/SidebarSkeleton";
import WriteStatus from "./WriteStatus.jsx";
import AddContactModal from "./AddContactModal.jsx";
import UserProfileModal from "./UserProfileModal.jsx";

const Sidebar = () => {
  const openStatusModal = useModalStore((state) => state.openStatusModal);
  const { getUsers, users, selectedUser, setSelectedUser, isUsersLoading, unreadMessages } =
    useChatStore();
  const { onlineUsers } = useAuthStore();

  const [showOnlineOnly, setShowOnlineOnly] = useState(false);
  const [showAddContactModal, setShowAddContactModal] = useState(false);
  const [profileUser, setProfileUser] = useState(null);

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  const filteredUsers = showOnlineOnly
    ? users.filter((user) => onlineUsers.includes(user._id))
    : users;

  if (isUsersLoading) return <SidebarSkeleton />;

  // onlineUsers includes the current user, so subtract one
  const onlineCount = Math.max(onlineUsers.length - 1, 0);

  const tabClass = (active) =>
    `rounded-md py-1.5 font-medium transition-colors ${
      active ? "bg-base-100 shadow-sm" : "text-base-content/60 hover:text-base-content"
    }`;

  return (
    <aside
      className={`h-full w-full shrink-0 flex-col md:w-80 md:border-r md:border-base-300 ${
        selectedUser ? "hidden md:flex" : "flex"
      }`}
    >
      <div className="flex items-center justify-between px-4 pt-4 pb-3">
        <h2 className="text-xl font-semibold tracking-tight">Chats</h2>
        <div className="flex items-center gap-1">
          <button
            onClick={openStatusModal}
            className="btn btn-ghost btn-circle btn-sm"
            aria-label="Write a status"
            title="Write a status"
          >
            <Pencil className="size-4" />
          </button>
          <button
            onClick={() => setShowAddContactModal(true)}
            className="btn btn-ghost btn-circle btn-sm"
            aria-label="Add contact"
            title="Add contact"
          >
            <UserPlus className="size-4" />
          </button>
        </div>
      </div>

      <div className="px-4 pb-3">
        <div role="tablist" className="grid grid-cols-2 rounded-lg bg-base-200 p-1 text-sm">
          <button
            role="tab"
            aria-selected={!showOnlineOnly}
            onClick={() => setShowOnlineOnly(false)}
            className={tabClass(!showOnlineOnly)}
          >
            All
          </button>
          <button
            role="tab"
            aria-selected={showOnlineOnly}
            onClick={() => setShowOnlineOnly(true)}
            className={tabClass(showOnlineOnly)}
          >
            Online ({onlineCount})
          </button>
        </div>
      </div>

      {/* Contact list */}
      <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-3">
        {filteredUsers.map((user) => {
          const isOnline = onlineUsers.includes(user._id);
          const isActive = selectedUser?._id === user._id;
          const unread = unreadMessages[user._id];

          return (
            <div
              key={user._id}
              role="button"
              tabIndex={0}
              aria-current={isActive ? "true" : undefined}
              onClick={() => setSelectedUser(user)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedUser(user);
                }
              }}
              className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                isActive ? "bg-primary/10" : "hover:bg-base-200"
              }`}
            >
              {/* Avatar opens the profile card */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setProfileUser(user);
                }}
                className="relative shrink-0 rounded-full"
                aria-label={`View ${user.fullName}'s profile`}
              >
                <img
                  src={user.profilePic?.trim() ? user.profilePic : "/avatar1.png"}
                  alt=""
                  className="size-11 rounded-full object-cover"
                />
                {isOnline && (
                  <span className="absolute right-0 bottom-0 size-3 rounded-full bg-success ring-2 ring-base-100" />
                )}
              </button>

              <div className="min-w-0 flex-1">
                <div className="truncate font-medium">{user.fullName}</div>
                <div
                  className={`text-sm ${isOnline ? "text-success" : "text-base-content/50"}`}
                >
                  {isOnline ? "Online" : "Offline"}
                </div>
              </div>

              {unread > 0 && (
                <span className="badge badge-primary badge-sm shrink-0">{unread}</span>
              )}
            </div>
          );
        })}

        {filteredUsers.length === 0 && (
          <p className="px-4 py-10 text-center text-sm text-base-content/60">
            {showOnlineOnly
              ? "No one is online right now."
              : "No contacts yet. Use the add button to invite someone by email."}
          </p>
        )}
      </div>

      <WriteStatus />
      <AddContactModal
        isOpen={showAddContactModal}
        onClose={() => setShowAddContactModal(false)}
      />
      {profileUser && (
        <UserProfileModal user={profileUser} onClose={() => setProfileUser(null)} />
      )}
    </aside>
  );
};

export default Sidebar;
