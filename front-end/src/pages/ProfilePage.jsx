import { useEffect, useState } from "react";
import { Camera, Mail, User } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";

const Field = ({ icon: Icon, label, children }) => (
  <div className="space-y-1.5">
    <div className="flex items-center gap-2 text-sm text-base-content/60">
      <Icon className="size-4" />
      {label}
    </div>
    {children}
  </div>
);

const ProfilePage = () => {
  const { authUser, isUpdatingProfile, updateProfile } = useAuthStore();
  const updateMyAbout = useChatStore((state) => state.updateMyAbout);

  const [selectedImg, setSelectedImg] = useState(null);
  const [about, setAbout] = useState(authUser.about || "");
  const [isSavingAbout, setIsSavingAbout] = useState(false);

  useEffect(() => {
    setAbout(authUser.about || "");
  }, [authUser.about]);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = async () => {
      const base64Image = reader.result;
      setSelectedImg(base64Image);
      await updateProfile({ profilePic: base64Image });
    };
  };

  const handleAboutSave = async () => {
    if (!about.trim()) return;
    setIsSavingAbout(true);
    await updateMyAbout(about.trim());
    setIsSavingAbout(false);
  };

  return (
    <div className="min-h-dvh bg-base-200 pt-14 pb-14 md:pt-16 md:pb-0">
      <div className="mx-auto max-w-xl space-y-4 px-4 py-6">
        {/* Identity */}
        <section className="rounded-2xl border border-base-300 bg-base-100 p-6 text-center shadow-sm">
          <div className="relative mx-auto size-28 w-fit">
            <img
              src={selectedImg || authUser.profilePic?.trim() || "/avatar1.png"}
              alt="Your profile photo"
              className="size-28 rounded-full object-cover ring-4 ring-base-200"
            />
            <label
              htmlFor="avatar-upload"
              className={`absolute right-0 bottom-0 grid size-9 cursor-pointer place-items-center rounded-full bg-primary text-primary-content shadow transition-transform hover:scale-105 ${
                isUpdatingProfile ? "pointer-events-none animate-pulse" : ""
              }`}
              title="Change photo"
            >
              <Camera className="size-4" />
              <span className="sr-only">Change photo</span>
              <input
                type="file"
                id="avatar-upload"
                className="hidden"
                accept="image/*"
                onChange={handleImageUpload}
                disabled={isUpdatingProfile}
              />
            </label>
          </div>
          <h1 className="mt-4 text-xl font-semibold">{authUser?.fullName}</h1>
          <p className="mt-1 text-sm text-base-content/60">
            {isUpdatingProfile ? "Uploading photo..." : authUser?.email}
          </p>
        </section>

        {/* Details */}
        <section className="space-y-5 rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">
          <h2 className="font-semibold">Your details</h2>

          <Field icon={User} label="Full name">
            <p className="rounded-xl bg-base-200 px-4 py-2.5">{authUser?.fullName}</p>
          </Field>

          <Field icon={Mail} label="Email address">
            <p className="rounded-xl bg-base-200 px-4 py-2.5 break-all">{authUser?.email}</p>
          </Field>

          <Field icon={User} label="About">
            <textarea
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              className="textarea min-h-24 w-full text-base"
              placeholder="Write something about yourself"
              disabled={isSavingAbout}
            />
            <div className="flex justify-end">
              <button
                onClick={handleAboutSave}
                disabled={isSavingAbout || !about.trim()}
                className="btn btn-primary btn-sm"
              >
                {isSavingAbout ? "Saving..." : "Save about"}
              </button>
            </div>
          </Field>
        </section>

        {/* Account */}
        <section className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">
          <h2 className="mb-2 font-semibold">Account</h2>
          <dl className="divide-y divide-base-300 text-sm">
            <div className="flex items-center justify-between py-3">
              <dt className="text-base-content/60">Member since</dt>
              <dd>{authUser.createdAt?.split("T")[0]}</dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="text-base-content/60">Status</dt>
              <dd className="font-medium text-success">Active</dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  );
};

export default ProfilePage;
