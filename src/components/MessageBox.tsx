import { useState, type FormEvent } from "react";
import { profile } from "../data/portfolio";

/** Sends messages and suggestions to email through FormSubmit (free, no server needed). */
const ENDPOINT = `https://formsubmit.co/ajax/${profile.email}`;

type Kind = "Message" | "Suggestion";
type Status = "idle" | "sending" | "sent" | "failed";

const field =
  "w-full rounded-xl border border-line bg-ink/60 px-4 py-3 text-snow placeholder:text-mist focus:border-accent focus:outline-none";

export default function MessageBox() {
  const [kind, setKind] = useState<Kind>("Message");
  const [status, setStatus] = useState<Status>("idle");
  const [fallback, setFallback] = useState("");
  const isMessage = kind === "Message";

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("_honey")) return; // filled only by bots
    setStatus("sending");
    // A ready-written email, offered if the service is slow or down
    setFallback(
      `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio: new ${kind.toLowerCase()}`)}&body=${encodeURIComponent(String(data.get("message")))}`,
    );
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        signal: AbortSignal.timeout(45000), // the free service can be slow; never stay on "Sending..."
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `Portfolio: new ${kind.toLowerCase()}`,
          _template: "table",
          type: kind,
          name: data.get("name") || "Not given",
          email: data.get("email") || "Not given",
          message: data.get("message"),
        }),
      });
      const reply = await res.json().catch(() => ({}));
      if (!res.ok || String(reply.success) === "false") throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form onSubmit={send} className="relative mx-auto mt-10 max-w-xl space-y-4 text-left">
      <div className="flex justify-center gap-2" role="group" aria-label="What would you like to send?">
        {(["Message", "Suggestion"] as Kind[]).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={kind === k}
            onClick={() => {
              setKind(k);
              setStatus("idle");
            }}
            className={`rounded-full border px-5 py-2 text-sm font-medium transition-colors ${
              kind === k ? "border-accent bg-accent text-onaccent" : "border-line hover:border-accent"
            }`}
          >
            {k === "Message" ? "Send a message" : "Give a suggestion"}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <input className={field} name="name" placeholder="Your name (optional)" autoComplete="name" />
        <input
          className={field}
          type="email"
          name="email"
          required={isMessage}
          placeholder={isMessage ? "Your email" : "Your email (optional)"}
          autoComplete="email"
        />
      </div>
      <textarea
        className={`${field} min-h-32 resize-y`}
        name="message"
        required
        maxLength={2000}
        placeholder={isMessage ? "Write your message here" : "What should I improve or build next?"}
      />
      <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-full bg-accent px-8 py-3.5 font-medium text-onaccent transition-transform hover:scale-[1.02] disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : `Send ${kind.toLowerCase()}`}
      </button>

      <p className="min-h-5 text-center text-sm text-mist" role="status">
        {status === "sent" && "Thank you! I got it."}
        {status === "failed" && (
          <>
            I could not confirm it was sent.{" "}
            <a href={fallback} className="text-accent underline">
              Send it with your email app
            </a>
          </>
        )}
      </p>
    </form>
  );
}
