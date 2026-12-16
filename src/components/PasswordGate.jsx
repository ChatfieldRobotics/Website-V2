import { useState } from "react";
import { Rise } from "./motion";

// SHA-256 of the password. Only the hash ships in the bundle, never the
// password itself. To change it: printf 'newpass' | sha256sum
const PASSWORD_HASH =
  "74b2584bb7f2a23931f4097496f2834ad9aaad4127210ceeef8765fbd050b6f7";

// Unlocks once per browser tab session, shared by every gated page.
const STORAGE_KEY = "photos-unlocked";

async function sha256(text) {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (b) =>
    b.toString(16).padStart(2, "0")
  ).join("");
}

export default function PasswordGate({ children }) {
  const [unlocked, setUnlocked] = useState(
    () => sessionStorage.getItem(STORAGE_KEY) === PASSWORD_HASH
  );
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  if (unlocked) return children;

  const submit = async (e) => {
    e.preventDefault();
    if ((await sha256(value)) === PASSWORD_HASH) {
      sessionStorage.setItem(STORAGE_KEY, PASSWORD_HASH);
      setUnlocked(true);
    } else {
      setError(true);
      setValue("");
    }
  };

  return (
    <section className="min-h-[60vh] flex items-center justify-center px-6 py-16 text-[#F5F5F5]">
      <Rise
        as="form"
        onSubmit={submit}
        className="w-full max-w-sm bg-[#141414] border border-[#2a2a2a] rounded-xl p-8"
      >
        <h1 className="text-3xl font-extrabold uppercase">Team Photos</h1>
        <div className="w-20 h-1.5 bg-[#B5121B] rounded my-4" />
        <label htmlFor="photo-password" className="block text-[#BFC3C7] mb-2">
          Enter the password to view photos.
        </label>
        <input
          id="photo-password"
          type="password"
          inputMode="numeric"
          autoComplete="current-password"
          autoFocus
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setError(false);
          }}
          aria-invalid={error}
          aria-describedby={error ? "photo-password-error" : undefined}
          className={`w-full px-4 py-3 rounded-lg bg-[#080808] border-2 text-base outline-none focus:border-[#BFC3C7] ${
            error ? "border-[#B5121B]" : "border-[#2a2a2a]"
          }`}
        />
        {error && (
          <p id="photo-password-error" role="alert" className="mt-2 text-sm text-[#ff5964]">
            Incorrect password.
          </p>
        )}
        <button
          type="submit"
          className="mt-6 w-full px-6 py-3 rounded-full bg-[#B5121B] hover:bg-[#6E0B12] font-bold transition"
        >
          Unlock
        </button>
      </Rise>
    </section>
  );
}
