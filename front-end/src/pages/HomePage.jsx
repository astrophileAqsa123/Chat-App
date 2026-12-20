import { useEffect } from "react";
import { useChatStore } from "../store/useChatStore";
import Sidebar from "../components/Sidebar";
import NoChatSelected from "../components/NoChatSelected";
import ChatContainer from "../components/ChatContainer";

const HomePage = () => {
  const {
    selectedUser,
    subscribeToMessages,
    unsubscribeFromMessages,
    users,
    getUsers,
    setSelectedUser,
  } = useChatStore();

  useEffect(() => {
    getUsers();
  }, []);

  // Auto-select the first user on desktop only.
  // On phones the contact list is the landing screen.
  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    if (isDesktop && users.length > 0 && !selectedUser) {
      setSelectedUser(users[0]);
    }
  }, [users]);

  useEffect(() => {
    subscribeToMessages();
    return () => unsubscribeFromMessages();
  }, [selectedUser]);

  return (
    <div className="h-dvh bg-base-200 pt-14 pb-14 md:px-6 md:pt-20 md:pb-5">
      <div className="mx-auto flex h-full max-w-6xl overflow-hidden bg-base-100 md:rounded-2xl md:border md:border-base-300 md:shadow-sm">
        <Sidebar />
        {!selectedUser ? <NoChatSelected /> : <ChatContainer />}
      </div>
    </div>
  );
};

export default HomePage;
