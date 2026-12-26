import { Mail, MapPin, Phone } from "lucide-react";
import { getContactPhone } from "@/lib/seo";
import { Button } from "@/components/ui/button";

const brief = [
  "Hello SourceLoom,",
  "",
  "Please review the following apparel order for a quote.",
  "",
  "Garment and fabric:",
  "Quantity by style, colour and size:",
  "Alternative quantity to price and preferred shipping terms:",
  "Delivery country and target date:",
  "Sample, testing or packaging requirements:",
  "",
  "Company and contact name:",
].join("\r\n");
const quoteEmail = `mailto:contact@sourceloom.me?subject=Apparel%20quote%20request&body=${encodeURIComponent(brief)}`;

export default function InquiryPage() {
  const phone = getContactPhone();

  return (
    <main>
      <section className="section-container gradient-hero">
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <h1 className="mb-5 text-4xl sm:text-5xl">Request an apparel quote</h1>
          <p className="mx-auto max-w-2xl text-lg leading-8 text-muted-foreground">
            Tell SourceLoom what you want to make, how many pieces you need per style
            and where and when you need them delivered. A sketch or tech pack helps
            us review the fabric, fit and finishing details.
          </p>
          <Button asChild size="lg" className="mt-6">
            <a href={quoteEmail} data-quote-brief><Mail aria-hidden="true" /> Start a quote email</a>
          </Button>
          <p className="mt-3 text-sm text-muted-foreground">
            Opens an editable brief in your email app. Estimates are fine for an initial enquiry.
          </p>
        </div>
      </section>
      <section className="section-container mx-auto max-w-3xl">
        <h2 className="mb-3 text-2xl">Compare quotes for the same order</h2>
        <p className="leading-7 text-muted-foreground">For a 300-piece order in three colours, ask whether the minimum applies to the whole style or to each 100-piece colour run. Request a second price at the next quantity break and keep fabric, packaging and delivery terms the same.</p>
        <a href="/apparel-quote-brief.txt" download className="mt-4 inline-flex min-h-11 items-center font-medium text-primary underline">Download the apparel quote template (TXT)</a>
      </section>
      <section className="section-container pattern-grid">
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-3">
          <div className="rounded-lg border bg-card p-6 text-center">
            <Mail className="mx-auto mb-3 h-8 w-8 text-primary" />
            <h2 className="mb-2 text-lg font-semibold">Email</h2>
            <a className="break-all text-muted-foreground hover:text-primary" href="mailto:contact@sourceloom.me">contact@sourceloom.me</a>
          </div>
          {phone && (
            <div className="rounded-lg border bg-card p-6 text-center">
              <Phone className="mx-auto mb-3 h-8 w-8 text-primary" />
              <h2 className="mb-2 text-lg font-semibold">Phone</h2>
              <a className="text-muted-foreground hover:text-primary" href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a>
            </div>
          )}
          <div className="rounded-lg border bg-card p-6 text-center">
            <MapPin className="mx-auto mb-3 h-8 w-8 text-primary" />
            <h2 className="mb-2 text-lg font-semibold">Location</h2>
            <p className="text-muted-foreground">Dhaka, Bangladesh</p>
          </div>
        </div>
      </section>
    </main>
  );
}
