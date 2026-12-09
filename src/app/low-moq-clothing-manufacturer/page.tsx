import type { Metadata } from "next";
import Link from "next/link";
import CTAButton from "@/components/ui/CTAButton";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Low MOQ Clothing Manufacturer for Small-Batch Apparel",
  description:
    "Planning a small apparel run? See what to include in a SourceLoom quote request and what to ask about garment, fabric and trim minimums.",
  path: "/low-moq-clothing-manufacturer",
  keywords: [
    "low moq clothing manufacturer",
    "small batch apparel production",
    "scalable garment manufacturing",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema({
  title: "Low MOQ Clothing Manufacturer for Small-Batch Apparel",
  path: "/low-moq-clothing-manufacturer",
});

export default function LowMoqClothingManufacturerPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section className="section-container gradient-hero">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-6">Low MOQ Clothing Manufacturer</h1>
          <p className="text-lg text-muted-foreground">
            Launch with manageable quantities and scale confidently as demand
            grows, with clear production checkpoints and communication.
          </p>
        </div>
      </section>

      <section className="section-container">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4">Who This Fits</h2>
          <ul className="space-y-2 text-muted-foreground list-disc pl-6">
            <li>Emerging brands and capsule collection launches</li>
            <li>Buyers testing new categories before scale-up</li>
            <li>Teams requiring phased ordering and inventory control</li>
          </ul>

          <h2 className="mb-4 mt-10">How We Support Low MOQ Orders</h2>
          <ul className="space-y-2 text-muted-foreground list-disc pl-6">
            <li>Style-level MOQ guidance during early costing</li>
            <li>Sampling-first approach to reduce rework risk</li>
            <li>Capacity planning for repeat and scale-up orders</li>
          </ul>

          <h2 className="mb-4 mt-10">
            What to Include in a Small-Batch Quote Request
          </h2>
          <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
            <li>
              <strong>Product:</strong> Share a tech pack or reference images
              with a description of each style.
            </li>
            <li>
              <strong>Quantities:</strong> List units by style and colour,
              with the size breakdown for each colour.
            </li>
            <li>
              <strong>Materials:</strong> Say whether stock fabric works or
              you need custom dyeing or printing. Include trim, label and
              packaging specifications.
            </li>
            <li>
              <strong>Sampling and delivery:</strong> List the samples and
              approvals you need, the shipping destination and your target
              delivery date.
            </li>
          </ul>
          <p className="mt-4 text-muted-foreground">
            Ask which minimum order quantity drives the quote: finished
            garments, fabric, trims or packaging. Confirm whether sampling
            and setup fees are separate, who pays for and keeps surplus
            materials, and which minimums and fees apply to repeat orders.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <CTAButton href="/inquiry" size="lg">
              Request Low MOQ Evaluation
            </CTAButton>
            <Link
              href="/capacity"
              className="inline-flex items-center justify-center rounded-md border border-border px-6 py-3 text-sm font-medium hover:bg-accent"
            >
              Review Capacity & Lead Times
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
