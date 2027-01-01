import type { Metadata } from "next";
import Link from "next/link";
import CapabilityTable from "@/components/ui/CapabilityTable";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { ShieldCheck, Search, Eye, ClipboardCheck } from "lucide-react";

export const metadata: Metadata = buildPageMetadata({
  title: "Garment Quality Control, AQL Inspection & Sorting",
  description:
    "Plan apparel inspections in Bangladesh. See what to check before cutting, how AQL sampling works and when to sort, rework and reinspect garments.",
  path: "/quality",
  keywords: [
    "garment quality control",
    "AQL 2.5 inspection",
    "apparel defect handling protocol",
  ],
});

const breadcrumbSchema = buildBreadcrumbSchema({
  title: "Garment Quality Control, AQL Inspection & Sorting",
  path: "/quality",
});

export default function QualityPage() {
  const rawMaterialChecks = [
    ["Fabric Inspection", "4-point system on inspection table", "100% of rolls"],
    ["Color Matching", "Under D65 light source", "Every lot"],
    ["GSM/Weight Check", "Electronic GSM cutter", "Random sampling"],
    ["Shrinkage Test", "AATCC/ISO standards", "Per lot"],
    ["Dimensional Stability", "After washing simulation", "Per style"],
    ["Color Fastness", "Wash, rub, light, perspiration", "Per lot"],
  ];

  const inlineQCPoints = [
    ["Pattern & Marking", "Marker efficiency, grain line", "Before cutting"],
    ["Cutting Accuracy", "Panel measurements", "Random 10%"],
    ["First Garment Approval", "Complete assembly check", "Every style"],
    ["Sewing Operations", "Stitch quality, seam strength", "Every 1 hour"],
    ["Measurements", "Spec sheet compliance", "Every 50 pcs"],
    ["Finishing", "Pressing, trimming, stain check", "100%"],
  ];

  const aqlLevels = [
    ["Critical Defects", "Zero acceptance", "Safety issues"],
    ["Major Defects", "2.5", "Significant quality issues"],
    ["Minor Defects", "4.0", "Cosmetic/aesthetic issues"],
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {/* Hero Section */}
      <section className="section-container gradient-hero">
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <ShieldCheck className="h-16 w-16 text-primary mx-auto mb-6" />
          <h1 className="mb-6 text-balance text-4xl sm:text-5xl lg:text-6xl">Garment Quality Control in Bangladesh</h1>
          <p className="text-lg text-muted-foreground">
            Planning an apparel order? Agree on measurements, defect categories and
            inspection requirements with the factory before production. Use this
            guide to build a quality plan around your approved sample.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm font-semibold underline underline-offset-4">
            <a href="#final-inspection">AQL sampling</a>
            <a href="#sorting">Sorting and rework</a>
            <Link href="/inquiry">Discuss your inspection brief</Link>
          </div>
        </div>
      </section>

      {/* QC Stages Overview */}
      <section className="section-container">
        <h2 className="mb-8 text-center">Quality Control Stages</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="text-center">
            <CardHeader>
              <Search className="h-10 w-10 text-primary mx-auto mb-4" />
              <CardTitle>Raw Material Inspection</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Fabric, trims, and accessories inspected before cutting. 4-point
                system for fabric defects. Color, GSM, and shrinkage testing.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Eye className="h-10 w-10 text-primary mx-auto mb-4" />
              <CardTitle>Inline Quality Checks</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                QC checkpoints during production. Measurements, stitch quality,
                construction verification. Immediate corrective action.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <ClipboardCheck className="h-10 w-10 text-primary mx-auto mb-4" />
              <CardTitle>Final Inspection</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Check a sample of finished garments against the agreed criteria.
                Record defects and decide whether to release or hold the lot.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Raw Material Inspection */}
      <section className="section-container gradient-accent">
        <h2 className="mb-8">Raw Material Inspection</h2>
        <Card>
          <CardHeader>
            <CardTitle>Pre-Production Material Checks</CardTitle>
            <p className="text-sm text-muted-foreground mt-2">
              Example checks and frequencies. Confirm the methods, coverage and pass criteria for each order.
            </p>
          </CardHeader>
          <CardContent>
            <CapabilityTable
              headers={["Inspection Type", "Method", "Frequency"]}
              rows={rawMaterialChecks}
            />
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>4-Point Fabric Inspection System</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 text-sm text-muted-foreground">
              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Defect Scoring:
                </h4>
                <ul className="space-y-1 ml-4">
                  <li>• Up to 3 inches = 1 point</li>
                  <li>• Over 3 through 6 inches = 2 points</li>
                  <li>• Over 6 through 9 inches = 3 points</li>
                  <li>• Over 9 inches defect = 4 points</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Acceptance Criteria:
                </h4>
                <p>
                  Set a limit with the mill before inspection. For example, if
                  the agreed limit is 40 points per 100 square yards, flag rolls
                  above that limit for rejection or a downgrade decision.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Inline QC */}
      <section className="section-container pattern-grid">
        <h2 className="mb-8">Inline Quality Checks</h2>
        <Card>
          <CardHeader>
            <CardTitle>Production Stage Checkpoints</CardTitle>
            <p className="text-sm text-muted-foreground mt-2">
              Example schedule for one production line. Agree on the frequency for each operation and style.
            </p>
          </CardHeader>
          <CardContent>
            <CapabilityTable
              headers={["Checkpoint", "Verification", "Timing"]}
              rows={inlineQCPoints}
            />
          </CardContent>
        </Card>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Measurement Verification</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Garment measurements checked against buyer spec sheet at multiple
                stages:
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Badge variant="outline" className="mr-2">
                    Stage 1
                  </Badge>
                  Cut panels before sewing
                </li>
                <li>
                  <Badge variant="outline" className="mr-2">
                    Stage 2
                  </Badge>
                  First garment approval
                </li>
                <li>
                  <Badge variant="outline" className="mr-2">
                    Stage 3
                  </Badge>
                  Every 50 pieces during production
                </li>
                <li>
                  <Badge variant="outline" className="mr-2">
                    Stage 4
                  </Badge>
                  After washing/finishing
                </li>
                <li>
                  <Badge variant="outline" className="mr-2">
                    Final
                  </Badge>
                  Pre-shipment inspection
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Corrective Action Protocol</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Possible responses to a quality issue include:
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Production line halt if critical defect found</li>
                <li>• Root cause analysis by supervisor</li>
                <li>• Operator retraining if skill-related</li>
                <li>• Machine adjustment if mechanical issue</li>
                <li>• Rework of affected pieces</li>
                <li>• Increased check frequency for next 2 hours</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Final Inspection & AQL */}
      <section id="final-inspection" className="section-container scroll-mt-20 pattern-dots">
        <h2 className="mb-4">How AQL sampling works at final inspection</h2>
        <p className="mb-6 max-w-3xl leading-7 text-muted-foreground">
          An acceptance quality limit (AQL) helps buyers and factories choose a
          sampling plan. Agree on the lot size, inspection level, sample size and
          acceptance and rejection counts for each defect category. An AQL of
          2.5 does not give a factory permission to ship 2.5% defective garments. See the{" "}
          <a className="font-medium underline" href="https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc22.htm">
            NIST guide to lot acceptance sampling
          </a>.
        </p>
        <p className="mb-6 max-w-3xl leading-7 text-muted-foreground">
          Before releasing a shipment, use the{" "}
          <Link className="font-medium underline" href="/blog/garment-inspection-report-checklist">
            garment inspection report checklist
          </Link>{" "}
          to reconcile the defect counts, measurements and quantities against your order.
        </p>
        <Card>
          <CardHeader>
            <CardTitle>Example defect criteria</CardTitle>
            <p className="text-sm text-muted-foreground mt-2">
              Confirm the classification of each defect against the buyer’s specification.
            </p>
          </CardHeader>
          <CardContent>
            <CapabilityTable
              headers={["Defect Category", "Example requirement", "Description"]}
              rows={aqlLevels}
            />
          </CardContent>
        </Card>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Critical Defects (Zero Acceptance)</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Zero acceptance for defects that render garment unsafe or
                unusable:
              </p>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Needle or metal contamination</li>
                <li>• Broken or unsafe fasteners</li>
                <li>• Chemical stains or odor</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Major Defects (AQL 2.5)</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Significant quality issues affecting functionality or aesthetics:
              </p>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Measurements outside the agreed tolerance</li>
                <li>• Seam puckering or open seams</li>
                <li>• Visible color shading between panels</li>
                <li>• Skip stitches or irregular stitching</li>
                <li>• Missing or defective trims</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Minor Defects (AQL 4.0)</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Cosmetic issues that do not affect garment functionality:
            </p>
            <div className="grid gap-4 md:grid-cols-2 text-sm text-muted-foreground">
              <ul className="space-y-1">
                <li>• Loose threads</li>
                <li>• Minor stitch irregularity</li>
                <li>• Slight puckering (non-critical areas)</li>
                <li>• Small fabric slubs or neps</li>
              </ul>
              <ul className="space-y-1">
                <li>• Minor shade variation (within tolerance)</li>
                <li>• Slight label misalignment</li>
                <li>• Light pencil marks (removable)</li>
                <li>• Minor packaging issues</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Defect Handling & Rework */}
      <section id="sorting" className="section-container scroll-mt-20 gradient-subtle">
        <h2 className="mb-4">When does a garment order need sorting?</h2>
        <div className="mb-8 max-w-3xl space-y-4 leading-7 text-muted-foreground">
          <p>
            A sample inspection helps you decide whether to accept a lot. Sorting
            separates affected pieces from the rest. If a sample fails, hold
            the lot and agree with the factory which cartons, sizes or production
            batches need a piece-by-piece check.
          </p>
          <p>
            For example, if a jacket sample has the wrong zipper, trace the trim
            batch and identify every style that used it. Separate the affected
            jackets, agree on a repair, then check the replacement zippers against
            the approved sample. Record how many pieces passed, needed rework or
            were rejected before deciding whether to release the shipment.
          </p>
          <p>
            For a new style, include hardware references and construction details in your{" "}
            <Link className="font-medium underline" href="/woven-apparel-manufacturer-usa">
              woven garment brief
            </Link>.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Rework Protocol</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Systematic approach to handle detected defects:
              </p>
              <div className="space-y-3 text-sm text-muted-foreground">
                <div>
                  <h4 className="font-semibold text-foreground mb-1">
                    Stage 1: Segregation
                  </h4>
                  <p>
                    Defective garments immediately separated and tagged with
                    defect description.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">
                    Stage 2: Assessment
                  </h4>
                  <p>
                    QC supervisor evaluates if rework is possible or garment must
                    be rejected.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">
                    Stage 3: Rework
                  </h4>
                  <p>
                    Skilled operators perform corrections. Re-inspection mandatory
                    after rework.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">
                    Stage 4: Documentation
                  </h4>
                  <p>
                    All defects and rework logged for trend analysis and process
                    improvement.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Example buyer reporting schedule</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Agree on who receives each report and when, including any third-party inspector.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Badge className="mr-2">Immediate</Badge>
                  Critical defects found in bulk production
                </li>
                <li>
                  <Badge className="mr-2">Within 24h</Badge>
                  Major defects exceeding AQL limits
                </li>
                <li>
                  <Badge className="mr-2">Weekly</Badge>
                  Quality report with defect rates and trends
                </li>
                <li>
                  <Badge className="mr-2">Pre-shipment</Badge>
                  Full inspection report with photos
                </li>
              </ul>
              <p className="mt-4 text-sm text-muted-foreground">
                Confirm third-party access, the reporting format and who can authorize
                shipment before booking an inspection.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-container">
        <div className="mx-auto max-w-3xl text-center rounded-lg border border-border bg-card p-6 sm:p-12 shadow-sm">
          <h2 className="mb-4">Plan inspections for your apparel order</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Send SourceLoom your product specifications, order quantity, destination
            and shipping date. Include measurement tolerances, defect photos or
            your inspection manual so we can review the scope with the factory.
          </p>
          <Link href="/inquiry" className={buttonVariants({ size: "lg" })}>
            Discuss quality checks
          </Link>
        </div>
      </section>
    </div>
  );
}
