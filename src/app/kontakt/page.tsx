import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Kontakt – Kreationen",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-lg px-5 py-10">
      <h1 className="font-heading text-3xl text-ink">Kontakt</h1>
      <p className="mt-2 text-ink-soft">
        Frage zu einem Stück, ein Auftragswunsch oder einfach ein liebes Wort – schreib uns gerne!
      </p>
      <div className="mt-6 rounded-3xl border border-border bg-white p-6 card-shadow">
        <ContactForm />
      </div>
    </div>
  );
}
