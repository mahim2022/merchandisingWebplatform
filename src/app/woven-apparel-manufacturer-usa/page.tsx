import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "OEM Woven Apparel Sourcing in Bangladesh",
  description:
    "Source woven shirts, pants and jackets from Bangladesh for your U.S. brand. See which fabrics, samples and quantities to specify for an OEM quote.",
  path: "/woven-apparel-manufacturer-usa",
  keywords: [
    "OEM woven apparel sourcing in Bangladesh",
    "woven shirt and pants supplier",
    "workwear manufacturer for brands",
    "woven outerwear manufacturing",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema({
  title: "OEM Woven Apparel Sourcing in Bangladesh",
  path: "/woven-apparel-manufacturer-usa",
});

export default function WovenApparelManufacturerUsaPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section className="section-container gradient-hero">
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <h1 className="mb-6 text-balance text-4xl sm:text-5xl lg:text-6xl">OEM Woven Apparel Sourcing in Bangladesh</h1>
          <p className="text-lg text-muted-foreground">
            SourceLoom helps U.S. brands find a woven apparel manufacturer in Bangladesh for their own designs.
            Send your shirt, pants or jacket specifications so we can assess fabric options, factory fit and order quantities.
          </p>
          <Link href="/inquiry" className={buttonVariants({ size: "lg", className: "mt-6" })}>
            Discuss a woven order
          </Link>
        </div>
      </section>

      <section className="section-container">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4">What to specify for each garment</h2>
          <p className="mb-6 text-muted-foreground">
            Ask each factory to quote the same fabric, construction and finishing details. Use the
            first sample to check the features that matter most for your style.
          </p>
          <dl className="divide-y divide-border rounded-xl border border-border bg-card px-6">
            <div className="grid gap-2 py-5 sm:grid-cols-3">
              <dt className="font-semibold">Woven shirts</dt>
              <dd className="leading-7 text-muted-foreground sm:col-span-2">
                For poplin, Oxford or chambray, specify fabric weight, collar stiffness and cuff construction.
                For checks or stripes, mark where the pattern should line up across the pocket and placket.
              </dd>
            </div>
            <div className="grid gap-2 py-5 sm:grid-cols-3">
              <dt className="font-semibold">Pants and workwear</dt>
              <dd className="leading-7 text-muted-foreground sm:col-span-2">
                For twill trousers or canvas uniforms, include the rise, inseam and pocket dimensions.
                Mark stress points that need reinforcement and specify the wash before checking fit.
              </dd>
            </div>
            <div className="grid gap-2 py-5 sm:grid-cols-3">
              <dt className="font-semibold">Jackets and woven outerwear</dt>
              <dd className="leading-7 text-muted-foreground sm:col-span-2">
                List the shell, lining, fasteners and any finish separately. For a lined jacket, check
                sleeve movement over the intended layers. Agree on test methods and target results for any performance claim.
              </dd>
            </div>
          </dl>

          <h2 className="mb-4 mt-10">What to Include in an OEM Woven Apparel Brief</h2>
          <p className="text-muted-foreground">
            Share a tech pack if available, or start with sketches and a reference sample. Include the garment type,
            fabric composition and weight, measurements and size range, trims, labels and packaging. Add estimated
            quantities by style and colour, destination and target delivery date so the production route can be assessed.
          </p>
          <p className="mt-4 text-muted-foreground">
            Ask which fabric or trim sets the minimum order quantity for each color. A shared shell fabric may
            still require separate orders for custom linings or zippers. Use the{" "}
            <Link className="font-medium underline" href="/low-moq-clothing-manufacturer">small-batch quote checklist</Link>{" "}
            to compare minimums, sampling fees and repeat orders.
          </p>
          <p className="mt-4 text-muted-foreground">
            Review fit on the development sample. Before bulk production, approve a pre-production sample with
            the agreed fabric, trims and labels, then decide which measurements and defects to check at{" "}
            <Link className="font-medium underline" href="/quality#final-inspection">final inspection</Link>.
          </p>

          <h2 className="mb-4 mt-10">How to Compare OEM Woven Quotes</h2>
          <p className="text-muted-foreground">
            Ask each supplier to price the same product definition. Keep the style revision, fabric construction, quantity by colour and size,
            sample checkpoints, inspection scope and delivery window in one comparison sheet. Separate confirmed details from assumptions that
            still need a swatch, test result or sample approval.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
            <li>Record the actual minimum by style, colour, fabric and trims, including any permitted substitutions.</li>
            <li>Compare sample charges, development timing and the pre-production approval point separately from the bulk unit price.</li>
            <li>Ask which construction, finish, label or packaging choice changes the price or lead time.</li>
            <li>Define the inspection scope and the documents needed before shipment release.</li>
          </ul>
          <p className="mt-4 text-muted-foreground">
            If a quote leaves one of these fields open, treat it as an unresolved assumption rather than comparing the unit prices alone.
            Send the same brief through{" "}
            <Link className="font-medium underline" href="/inquiry">Request a woven quote</Link>{" "}
            so the proposed route can be assessed against the same requirements.
          </p>

          <h2 className="mb-4 mt-10">U.S. Labels and Testing to Confirm Before Sampling</h2>
          <p className="text-muted-foreground">
            For general wearing apparel destined for the U.S., agree on label artwork and a testing plan with your
            importer before approving samples. Include these decisions in the tech pack so the sample can be checked
            against the same requirements as the production order. Use the{" "}
            <Link className="font-medium underline" href="/blog/woven-apparel-tech-pack-checklist">
              woven apparel tech pack checklist
            </Link>{" "}
            to record the testing decision and confirm who will supply any required certificate data.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
            <li>
              Confirm fiber content, country of origin and the identity of the responsible business for the label.
              Agree on care instructions and label placement for the garment.
              See the{" "}
              <a className="font-medium underline" href="https://www.ftc.gov/news-events/topics/tools-consumers/apparel-labeling">
                FTC apparel labeling guidance
              </a>{" "}
              and{" "}
              <a className="font-medium underline" href="https://www.ftc.gov/legal-library/browse/rules/care-labeling-textile-wearing-apparel-certain-piece-goods-text">
                Care Labeling Rule
              </a>.
            </li>
            <li>
              Ask your importer to confirm the applicable flammability standard, whether the fabrics qualify for a testing
              exemption, and who will arrange any required tests and retain reports or exemption records.
              See the{" "}
              <a className="font-medium underline" href="https://www.cpsc.gov/FAQ/Clothing">
                CPSC guidance on general wearing apparel
              </a>.
            </li>
          </ul>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Link href="/usa-canada-apparel-sourcing" className="rounded-xl border border-border bg-background p-4 text-sm font-medium text-foreground hover:bg-accent">
              Explore USA and Canada sourcing support
            </Link>
            <Link href="/capacity" className="rounded-xl border border-border bg-background p-4 text-sm font-medium text-foreground hover:bg-accent">
              Review production capacity and lead times
            </Link>
            <Link href="/quality" className="rounded-xl border border-border bg-background p-4 text-sm font-medium text-foreground hover:bg-accent">
              Review quality control and AQL standards
            </Link>
            <Link href="/compliance" className="rounded-xl border border-border bg-background p-4 text-sm font-medium text-foreground hover:bg-accent">
              Review compliance and certifications
            </Link>
          </div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href="/inquiry" className={buttonVariants({ size: "lg" })}>
              Request a woven quote
            </Link>
            <Link
              href="/capabilities#woven"
              className="inline-flex items-center justify-center rounded-md border border-border px-6 py-3 text-sm font-medium hover:bg-accent"
            >
              View Woven Capabilities
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
