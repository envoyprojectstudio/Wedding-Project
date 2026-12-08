"use client";

import { useEffect, useState, FormEvent, Suspense } from "react";
import { useParams } from "next/navigation";

type RsvpData = {
  name: string;
  email: string;
  attending: boolean;
  message: string | null;
};

function UpdateRsvpForm() {
  const params = useParams<{ token: string }>();
  const token = params.token;

  const [rsvp, setRsvp] = useState<RsvpData | null>(null);
  const [name, setName] = useState("");
  const [attending, setAttending] = useState(true);
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    async function loadRsvp() {
      try {
        const response = await fetch(
          `/api/rsvp/update/${encodeURIComponent(token)}`,
          { cache: "no-store" }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Could not load your RSVP.");
        }

        setRsvp(data);
        setName(data.name);
        setAttending(data.attending);
        setMessage(data.message || "");
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    if (token) {
      loadRsvp();
    }
  }, [token]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(
        `/api/rsvp/update/${encodeURIComponent(token)}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            attending,
            message,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not update your RSVP.");
      }

      setSuccess("Your RSVP has been updated successfully!");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        Loading your RSVP...
      </main>
    );
  }

  if (!rsvp) {
    return (
      <main className="min-h-screen flex items-center justify-center p-6">
        <p>{error || "This update link is invalid or expired."}</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#fff8ef] px-4 py-12">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-center text-3xl font-serif text-[#79513a]">
          Update Your RSVP
        </h1>

        <p className="mb-8 text-center text-[#8b7463]">
          Changed your plans? You can update your response here.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-[#79513a]">
              Your Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={100}
              required
              className="w-full rounded-lg border border-[#e7d7c8] px-4 py-3 outline-none focus:border-[#a87956]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#79513a]">
              Email
            </label>
            <input
              type="email"
              value={rsvp.email}
              disabled
              className="w-full rounded-lg border border-[#e7d7c8] bg-[#f8f3ee] px-4 py-3 text-gray-500"
            />
            <p className="mt-1 text-xs text-gray-500">
              Your email address cannot be changed.
            </p>
          </div>

          <div>
            <p className="mb-3 text-sm font-medium text-[#79513a]">
              Will you be attending?
            </p>

            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="attending"
                  checked={attending === true}
                  onChange={() => setAttending(true)}
                />
                Joyfully Accept
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="attending"
                  checked={attending === false}
                  onChange={() => setAttending(false)}
                />
                Regretfully Decline
              </label>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#79513a]">
              Message (Optional)
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={1000}
              rows={4}
              className="w-full rounded-lg border border-[#e7d7c8] px-4 py-3 outline-none focus:border-[#a87956]"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          {success && <p className="text-sm text-green-700">{success}</p>}

          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-lg bg-[#946747] px-6 py-3 font-medium text-white transition hover:bg-[#79513a] disabled:opacity-60"
          >
            {saving ? "Saving..." : "Update RSVP"}
          </button>
        </form>
      </div>
    </main>
  );
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen flex items-center justify-center">
          Loading your RSVP...
        </main>
      }
    >
      <UpdateRsvpForm />
    </Suspense>
  );
}