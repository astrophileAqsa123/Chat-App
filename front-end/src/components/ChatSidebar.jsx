import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { useChatStore } from "../store/useChatStore";
import SidebarSkeleton from "./skeleton/SidebarSkeleton";
import CreateGroupModal from "./CreateGroupModal.jsx";

export default function ChatSidebar() {
  const { groups, getGroups, setSelectedGroup, selectedGroup, unreadGroupMessages, isGroupsLoading } =
    useChatStore();
  const [showGroupModal, setShowGroupModal] = useState(false);

  useEffect(() => {
    getGroups();
  }, [getGroups]);

  if (isGroupsLoading) return <SidebarSkeleton />;

  return (
    <aside
      className={`h-full w-full shrink-0 flex-col md:w-80 md:border-r md:border-base-300 ${
        selectedGroup ? "hidden md:flex" : "flex"
      }`}
    >
      <div className="flex items-center justify-between px-4 pt-4 pb-3">
        <h2 className="text-xl font-semibold tracking-tight">Groups</h2>
        <button onClick={() => setShowGroupModal(true)} className="btn btn-primary btn-sm gap-1">
          <Plus className="size-4" />
          New group
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-3">
        {groups.map((group) => {
          const isActive = selectedGroup?._id === group._id;
          const unread = unreadGroupMessages[group._id];

          return (
            <button
              key={group._id}
              onClick={() => setSelectedGroup(group)}
              aria-current={isActive ? "true" : undefined}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                isActive ? "bg-primary/10" : "hover:bg-base-200"
              }`}
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-lg font-semibold text-primary-content">
                {group.name.charAt(0).toUpperCase()}
              </span>

              <div className="min-w-0 flex-1">
                <div className="truncate font-medium">{group.name}</div>
                <div className="text-sm text-base-content/50">
                  {group.members.length} {group.members.length === 1 ? "member" : "members"}
                </div>
              </div>

              {unread > 0 && <span className="badge badge-primary badge-sm shrink-0">{unread}</span>}
            </button>
          );
        })}

        {groups.length === 0 && (
          <p className="px-4 py-10 text-center text-sm text-base-content/60">
            You are not in any groups yet. Create one to start a shared conversation.
          </p>
        )}
      </div>

      <CreateGroupModal isOpen={showGroupModal} onClose={() => setShowGroupModal(false)} />
    </aside>
  );
}
