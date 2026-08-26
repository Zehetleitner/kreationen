import { getAllowedReviewerEmails } from "@/lib/data";
import ReviewerCircleManager from "@/components/ReviewerCircleManager";

export default async function AdminCirclePage() {
  const emails = await getAllowedReviewerEmails();

  return (
    <div>
      <h1 className="font-heading text-3xl text-ink">Engerer Kreis</h1>
      <p className="mt-1 text-ink-soft">
        Diese E-Mail-Adressen dürfen sich anmelden und Fotos mit Sternen bewerten – unabhängig
        davon, ob sich die Person schon einmal angemeldet hat.
      </p>
      <div className="mt-6 rounded-3xl border border-border bg-white p-6 card-shadow">
        <ReviewerCircleManager initialEmails={emails} />
      </div>
    </div>
  );
}
