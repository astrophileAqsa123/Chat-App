import { Send } from "lucide-react";
import { THEMES } from "../constants";
import { useThemeStore } from "../store/useThemeStore";

const PREVIEW_MESSAGES = [
  { id: 1, content: "Hey! How's it going?", isSent: false },
  { id: 2, content: "I'm doing great! Just working on some new features.", isSent: true },
];

const SettingsPage = () => {
  const { theme, setTheme } = useThemeStore();

  return (
    <div className="min-h-dvh bg-base-200 pt-14 pb-14 md:pt-16 md:pb-0">
      <div className="mx-auto max-w-5xl space-y-8 px-4 py-6">
        <section>
          <h2 className="text-lg font-semibold">Theme</h2>
          <p className="mt-1 text-sm text-base-content/60">
            Choose how your chat looks. Your pick is saved on this device.
          </p>

          <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
            {THEMES.map((t) => (
              <button
                key={t}
                aria-pressed={theme === t}
                onClick={() => setTheme(t)}
                className={`flex flex-col items-center gap-1.5 rounded-xl border p-2 transition-colors ${
                  theme === t
                    ? "border-primary bg-base-100 ring-1 ring-primary"
                    : "border-transparent hover:bg-base-100"
                }`}
              >
                <div className="relative h-8 w-full overflow-hidden rounded-md" data-theme={t}>
                  <div className="absolute inset-0 grid grid-cols-4 gap-px p-1">
                    <div className="rounded bg-primary"></div>
                    <div className="rounded bg-secondary"></div>
                    <div className="rounded bg-accent"></div>
                    <div className="rounded bg-neutral"></div>
                  </div>
                </div>
                <span className="w-full truncate text-center text-[11px] font-medium">
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </span>
              </button>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-lg font-semibold">Preview</h2>
          <div className="mx-auto max-w-lg overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm">
            <div className="flex items-center gap-3 border-b border-base-300 px-4 py-3">
              <div className="grid size-9 place-items-center rounded-full bg-primary font-medium text-primary-content">
                J
              </div>
              <div>
                <h3 className="text-sm leading-tight font-semibold">John Doe</h3>
                <p className="text-xs text-success">Online</p>
              </div>
            </div>

            <div className="min-h-44 space-y-2 p-4">
              {PREVIEW_MESSAGES.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isSent ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-3.5 py-2 ${
                      message.isSent
                        ? "rounded-br-md bg-primary text-primary-content"
                        : "rounded-bl-md bg-base-content/10"
                    }`}
                  >
                    <p className="text-[15px] leading-snug">{message.content}</p>
                    <p className="mt-1 text-right text-[11px] opacity-70">12:00</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-2 border-t border-base-300 px-4 py-3">
              <input
                type="text"
                className="input min-w-0 flex-1 rounded-full text-base"
                placeholder="Type a message"
                value="This is a preview"
                readOnly
              />
              <button className="btn btn-primary btn-circle" aria-label="Send">
                <Send className="size-[18px]" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default SettingsPage;
