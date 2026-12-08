import { Link } from "react-router-dom";
import { useCanonical } from "@/lib/useCanonical";

import { useT } from "@/lib/i18n";

export default function Unsubscribe() {
  const { display } = useT();
  const polish = display === "pl";
  useCanonical("/unsubscribe", {
    title: polish ? "Rezygnacja z subskrypcji | Business Matching Global" : "Unsubscribe | Business Matching Global",
    description: polish ? "Jak zrezygnować z newslettera Business Matching Global." : "Manage your subscription preferences.",
  });

  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center space-y-5 border border-border rounded-xl p-8 bg-card shadow-sm">
        <h1 className="text-2xl font-semibold">{polish ? "Rezygnacja z subskrypcji" : "Unsubscribe"}</h1>
        <p className="text-muted-foreground">
          {polish ? "Aby zrezygnować z wiadomości Business Matching Global, prosimy skorzystać z linku do rezygnacji w stopce otrzymanego e-maila." : "Every email we send includes an unsubscribe link at the bottom. Please use that link to stop receiving messages from Business Matching Global."}
        </p>
        <p className="text-muted-foreground">
          {polish ? "Jeśli nie mają już Państwo naszej wiadomości, prosimy napisać na adres" : "If you no longer have one of our emails, write to"}{" "}
          <a href="mailto:info@businessmatching.global" className="text-primary hover:underline">
            info@businessmatching.global
          </a>{" "}
          {polish ? "– usuniemy adres z listy wysyłkowej." : "and we will remove your address."}
        </p>
        <Link to="/" className="inline-block text-sm text-primary hover:underline">
          {polish ? "Wróć na stronę główną" : "Back to website"}
        </Link>
      </div>
    </main>
  );
}
