import ChatSidebar from "../components/ChatSidebar.jsx";
import GroupChatContainer from "../components/GroupChatContainer.jsx";

const GroupPage = () => {
  return (
    <div className="h-dvh bg-base-200 pt-14 pb-14 md:px-6 md:pt-20 md:pb-5">
      <div className="mx-auto flex h-full max-w-6xl overflow-hidden bg-base-100 md:rounded-2xl md:border md:border-base-300 md:shadow-sm">
        <ChatSidebar />
        <GroupChatContainer />
      </div>
    </div>
  );
};

export default GroupPage;
