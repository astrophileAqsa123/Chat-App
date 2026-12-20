import { useState } from "react";
import { axiosInstance } from "../lib/axios.js";
import Modal from "./Modal.jsx";

const AddContactModal = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      await axiosInstance.post("/contacts/add-by-email", { email });
      setSuccessMsg("Contact added.");
      setEmail("");
      window.location.reload();
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add a contact">
      <form onSubmit={handleSubmit} className="space-y-4">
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
            autoComplete="off"
            className="input w-full text-base"
            placeholder="friend@example.com"
          />
        </div>

        <button type="submit" disabled={loading} className="btn btn-primary w-full">
          {loading ? "Adding..." : "Add contact"}
        </button>

        {successMsg && <p className="text-center text-sm text-success">{successMsg}</p>}
        {errorMsg && <p className="text-center text-sm text-error">{errorMsg}</p>}
      </form>
    </Modal>
  );
};

export default AddContactModal;
