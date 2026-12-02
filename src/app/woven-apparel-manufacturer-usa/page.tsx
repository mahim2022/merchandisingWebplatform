import type { Metadata } from "next";
import Link from "next/link";
import CTAButton from "@/components/ui/CTAButton";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Woven Apparel Sourcing for US Brands",
  description:
    "Explore Bangladesh woven apparel sourcing for US brands, from an OEM buyer brief and sample review to order-specific production planning.",
  path: "/woven-apparel-manufacturer-usa",
  keywords: [
    "woven apparel manufacturer usa",
    "woven shirt and pants supplier",
    "workwear manufacturer for brands",
    "USA woven garment supplier",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema({
  title: "Woven Apparel Sourcing for US Brands",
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
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-6">Woven Apparel Sourcing for US Brands</h1>
          <p className="text-lg text-muted-foreground">
            SourceLoom helps U.S. buyers develop and source woven garments through manufacturing relationships in Bangladesh.
            Product fit, quantities and delivery terms are assessed for each order.
          </p>
        </div>
      </section>

      <section className="section-container">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4">Woven Product Scope</h2>
          <ul className="space-y-2 text-muted-foreground list-disc pl-6">
            <li>Woven shirts, trousers, jackets, uniforms, and workwear</li>
            <li>Poplin, twill, canvas, oxford, and chambray experience</li>
            <li>MOQ and lead times aligned to style complexity</li>
            <li>Pre-production clarification for trims and packaging details</li>
          </ul>

          <h2 className="mb-4 mt-10">Execution Model</h2>
          <ul className="space-y-2 text-muted-foreground list-disc pl-6">
            <li>Development sample and PP sample checkpoints</li>
            <li>Inline quality controls across key operations</li>
            <li>Final inspection before shipment handover</li>
          </ul>

          <h2 className="mb-4 mt-10">What to Include in an OEM Woven Apparel Brief</h2>
          <p className="text-muted-foreground">
            Share a tech pack if available, or start with sketches and a reference sample. Include the garment type,
            fabric composition and weight, measurements and size range, trims, labels and packaging. Add estimated
            quantities by style and colour, destination and target delivery date so the production route can be assessed.
          </p>
          <p className="mt-4 text-muted-foreground">
            Discuss fabric and construction options, sample approvals, inspection requirements and the proposed production
            schedule before placing an order. Minimum quantities, costs and timing depend on the agreed specification and factory.
          </p>

          <h2 className="mb-4 mt-10">U.S. Labels and Testing to Confirm Before Sampling</h2>
          <p className="text-muted-foreground">
            For general wearing apparel destined for the U.S., agree on label artwork and a testing plan with your
            importer before approving samples. Include these decisions in the tech pack so the sample can be checked
            against the same requirements as the production order.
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
            <CTAButton href="/inquiry" size="lg">
              Request Woven Production Evaluation
            </CTAButton>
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
