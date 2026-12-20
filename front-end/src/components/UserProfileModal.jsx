import { useEffect, useState } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import { X } from "lucide-react";
import { useChatStore } from "../store/useChatStore";

const UserProfileModal = ({ user, onClose }) => {
  const { getUserAbout } = useChatStore();
  const [about, setAbout] = useState("");

  useEffect(() => {
    if (user?._id) {
      const fetchAbout = async () => {
        const result = await getUserAbout(user._id);
        setAbout(result);
      };
      fetchAbout();
    }
  }, [user]);

  return (
    <Dialog open={!!user} onClose={onClose} className="relative z-[60]">
      <div className="fixed inset-0 bg-black/50" aria-hidden="true" />
      <div className="fixed inset-0 flex items-end justify-center sm:items-center sm:p-4">
        <DialogPanel className="relative w-full rounded-t-2xl bg-base-100 p-6 pt-8 shadow-xl sm:max-w-sm sm:rounded-2xl">
          <button
            onClick={onClose}
            className="btn btn-ghost btn-circle btn-sm absolute top-3 right-3"
            aria-label="Close"
          >
            <X className="size-4" />
          </button>

          <div className="flex flex-col items-center gap-1 text-center">
            <img
              src={user.profilePic?.trim() || "/avatar1.png"}
              alt={user.fullName}
              className="mb-3 size-24 rounded-full object-cover"
            />
            <h2 className="text-lg font-semibold">{user.fullName}</h2>
            <p className="text-sm text-base-content/60">{user.email}</p>
            <p className="mt-4 w-full rounded-xl bg-base-200 px-4 py-3 text-sm break-words">
              {about || "No about info yet."}
            </p>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
};

export default UserProfileModal;
