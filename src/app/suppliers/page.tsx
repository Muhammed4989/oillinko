import { pageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHeader } from "@/components/ui";

export const metadata: Metadata = pageMetadata(
  "Oil and Gas Industry Suppliers – RFQ Checklist",
  "Compare oil and gas suppliers with a six-point RFQ checklist. See how to check factory details, certificates, testing costs and delivery in two valve quotes.",
  "/suppliers",
);

const regions = [
  {
    title: "Türkiye",
    text: "Our office is in Istanbul. For an offer dispatched from Türkiye, ask for the manufacturing site, the collection point and the documents available for each line item.",
  },
  {
    title: "Europe",
    text: "If the project specifies EU manufacture, ask which factory will produce the item and what evidence the supplier can provide for that production site.",
  },
  {
    title: "Gulf & Middle East",
    text: "For proposed regional suppliers, request evidence of experience with the standards, documentation and delivery needs of your project.",
  },
  {
    title: "Asia",
    text: "Assess proposed production against your requirements, using factory evidence, applicable certificates and quoted commercial terms.",
  },
];

const criteria = [
  "Factory and scope. Identify the proposed manufacturing site and the work each subcontractor will perform.",
  "Technical compliance. Match the model, material grade, dimensions and quantity to the RFQ. Record every deviation by line item.",
  "Traceability. Where the order calls for an EN 10204 Type 3.1 inspection certificate, ask how the heat or batch reference will link to the delivered item.",
  "Testing. List the required inspections, acceptance criteria, witness points and any charges for third-party attendance.",
  "Qualifications. For welded items, ask which procedures and welder qualifications cover the proposed work under the project specification.",
  "Delivery and price. Compare packing, freight, exclusions, quote validity and the date at the same named delivery point. Ask for evidence of comparable deliveries.",
];

const faqs = [
  {
    q: "What do oil and gas industry suppliers provide?",
    a: "Oil and gas industry suppliers provide equipment, materials and services to operators, contractors and EPC companies, for example pumps, valves, flanges, fittings, gaskets, pressure vessels, instrumentation and inspection services. What a supplier can actually deliver depends on its facility, approvals and the specification of each order.",
  },
  {
    q: "How do you evaluate an oil and gas material supplier?",
    a: "Compare the supplier evidence with the written requirement for the order: proof of the production facility, material test certificates such as EN 10204 Type 3.1 with traceability, testing capability, applicable welding qualifications and export or delivery history. Ask for these documents before approving an offer, and confirm availability and commercial terms for each request.",
  },
  {
    q: "Does a directory listing mean a company is an Oillinko supplier?",
    a: "No. The company directory is an independent reference. A directory entry does not confirm an Oillinko supplier relationship, stock or availability for your request.",
  },
  {
    q: "How can I find suppliers for a specific oil and gas equipment list?",
    a: "Send your bill of quantities or equipment list through the RFQ form. Oillinko, based in Istanbul, reviews the requirement and coordinates supplier enquiries; supplier status, specification, origin and availability are confirmed for each request.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function SuppliersPage() {
  return (
    <>
      <PageHeader
        title="How to compare oil and gas suppliers"
        subtitle="Ask each supplier to quote the same items, tests and delivery point. Use the six checks below to spot missing costs and documents before you select an offer."
      />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-10 rounded-xl border border-line bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold">Build a shortlist for your equipment list</h2>
          <p className="mt-3 leading-relaxed text-muted">
            Start with the product family and the supplier’s role. For a valve order, identify who makes the valve,
            who assembles the actuator and who will issue the test report. A directory listing alone establishes
            neither an Oillinko relationship nor availability for an order.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-accent underline-offset-4">
            <a href="#supplier-checklist" className="py-2 underline">Jump to the six checks</a>
            <Link href="/oil-and-gas/companies" className="py-2 underline">Browse the company directory</Link>
            <a href="#valve-quote-example" className="py-2 underline">Compare two valve quotes</a>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {regions.map((r) => (
            <div key={r.title} className="rounded-lg border border-line bg-oil-800 p-6">
              <h2 className="text-lg font-semibold text-accent">{r.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{r.text}</p>
            </div>
          ))}
        </div>

        <div id="supplier-checklist" tabIndex={-1} className="mt-14 scroll-mt-24 rounded-lg border border-line bg-oil-800 p-6 sm:p-8">
          <h2 className="text-xl font-bold">Six checks for an oil and gas supplier quotation</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {criteria.map((c) => (
              <li key={c} className="flex gap-3 text-sm leading-relaxed text-muted">
                <svg
                  className="mt-0.5 shrink-0"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="3"
                >
                  <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {c}
              </li>
            ))}
          </ul>
        </div>
        <section id="valve-quote-example" tabIndex={-1} className="mt-14 scroll-mt-24">
          <h2 className="text-xl font-bold">Which valve quote covers the full order?</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted">
            In this example, the buyer requests 12 gate valves, witnessed testing, material records and delivery to site.
            Both suppliers quote the same valve size and pressure class.
          </p>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-line bg-white p-6">
              <h3 className="font-semibold">Offer A includes collection at the factory</h3>
              <p className="mt-2 leading-relaxed text-muted">
                The supplier quotes a lower unit price and includes a routine test report. Ask for the cost of witness attendance,
                the required material records, packing and freight to the site.
              </p>
            </div>
            <div className="rounded-lg border border-line bg-white p-6">
              <h3 className="font-semibold">Offer B includes delivery to site</h3>
              <p className="mt-2 leading-relaxed text-muted">
                The supplier includes witnessed testing and freight. Ask for the inspection date, the report issuer
                and the link between each valve and its material records.
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-3xl leading-relaxed text-muted">
            Compare the delivered totals only after both suppliers confirm the same scope in writing. Mark any unpriced item as open.
            Check the <Link className="text-accent underline" href="/quality">inspection and documentation requirements</Link> or{" "}
            <Link className="text-accent underline" href="/rfq">send your equipment list for a quotation</Link>.
          </p>
        </section>
        <div className="mt-14">
          <h2 className="text-xl font-bold">Oil and gas supplier questions, answered</h2>
          <div className="mt-5 space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-lg border border-line bg-oil-800 p-6">
                <h3 className="text-base font-semibold">{f.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      </section>
      <CtaBand />
    </>
  );
}
