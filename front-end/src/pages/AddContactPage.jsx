import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { axiosInstance } from "../lib/axios";

const AddContactPage = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      await axiosInstance.post("/contacts/add-by-email", { email });
      setSuccessMsg("Contact added.");
      setEmail("");
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-dvh items-center justify-center bg-base-200 px-4 pt-14 pb-14 md:pt-16 md:pb-0">
      <div className="w-full max-w-sm rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">
        <h1 className="text-xl font-semibold">Add a contact</h1>
        <p className="mt-1 text-sm text-base-content/60">
          Enter the email they used to sign up.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="contact-email" className="text-sm font-medium">
              Email address
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="friend@example.com"
              className="input w-full text-base"
            />
          </div>

          <button type="submit" disabled={loading} className="btn btn-primary w-full">
            {loading ? "Adding..." : "Add contact"}
          </button>
        </form>

        {successMsg && <p className="mt-3 text-center text-sm text-success">{successMsg}</p>}
        {errorMsg && <p className="mt-3 text-center text-sm text-error">{errorMsg}</p>}

        <button onClick={() => navigate("/")} className="btn btn-ghost mt-4 w-full">
          Back to chats
        </button>
      </div>
    </div>
  );
};

export default AddContactPage;
