import { getContactMessages } from "@/lib/data";
import MessageRow from "@/components/MessageRow";

export default async function AdminMessagesPage() {
  const messages = await getContactMessages();

  return (
    <div>
      <h1 className="font-heading text-3xl text-ink">Nachrichten</h1>
      <p className="mt-1 text-ink-soft">
        Alles, was über das Kontaktformular ankommt – zusätzlich als E-Mail-Benachrichtigung.
      </p>

      {messages.length === 0 ? (
        <p className="mt-6 text-sm text-ink-soft">Noch keine Nachrichten.</p>
      ) : (
        <div className="mt-6 flex flex-col gap-3">
          {messages.map((message) => (
            <MessageRow key={message.id} message={message} />
          ))}
        </div>
      )}
    </div>
  );
}
