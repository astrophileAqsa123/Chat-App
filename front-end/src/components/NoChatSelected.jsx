import { MessageSquare } from "lucide-react";

const NoChatSelected = ({
  title = "Pick a chat to get started",
  description = "Choose a contact from the list to open your conversation.",
  icon: Icon = MessageSquare,
}) => {
  return (
    <div className="hidden min-w-0 flex-1 flex-col items-center justify-center bg-base-100 p-10 text-center md:flex">
      <span className="mb-5 grid size-16 place-items-center rounded-2xl bg-primary/10 text-primary">
        <Icon className="size-8" />
      </span>
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="mt-2 max-w-xs text-sm text-base-content/60">{description}</p>
    </div>
  );
};

export default NoChatSelected;
