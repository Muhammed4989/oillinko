import { pageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { site } from "@/lib/site";
import RfqForm from "@/components/RfqForm";
import { rfqOptions } from "@/lib/rfq-options";
import { getGroup, groupUrl, typeUrl } from "@/lib/catalogue";

export const metadata: Metadata = pageMetadata(
  "Request a Quote for Oil & Gas Equipment or Services",
  "Send equipment specifications, a BOQ or a service scope to Oillinko. Our team reviews your requirements and coordinates sourcing enquiries.",
  "/rfq",
);

export default async function RfqPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = await searchParams;
  const group = typeof query.category === "string" ? getGroup(query.category) : undefined;
  const item = group?.types.find(t => t.id === query.item);
  const origin = typeof query.origin === "string" ? query.origin.slice(0, 100) : "";
  return (
    <>
      <PageHeader
        title="Request a Quote"
        subtitle="Send us your bill of quantities, equipment list or service scope. We'll review your requirements and contact suitable suppliers for quotations."
      />
      <section className="mx-auto max-w-3xl px-4 py-14">
        <div className="rounded-xl border border-line bg-oil-800 p-6 sm:p-8">
          <RfqForm options={rfqOptions} key={`${group?.slug}/${item?.id}/${origin}`} initialCategory={group?.name ?? "Multiple / full BOQ"} initialItem={item?.name} initialKind={item?.kind ?? group?.kind ?? ""} initialOrigin={origin} sourcePage={group ? (item ? typeUrl(group,item) : groupUrl(group)) : "/rfq"} />
        </div>
        <div className="mt-6 rounded-lg border border-line bg-oil-800 p-6 text-sm leading-relaxed text-muted">
          <p className="font-semibold text-foreground">Prefer email or phone?</p>
          <p className="mt-2">
            Send your documents directly to{" "}
            <a className="text-accent underline underline-offset-4" href="mailto:info@oillinko.com">
              info@oillinko.com
            </a>{" "}
            or call our office at{" "}
            <a className="text-accent underline underline-offset-4" href={`tel:${site.headOffice.phone.replace(/\s/g, "")}`}>
              {site.headOffice.phone}
            </a>
            . Include your specifications and requested timing so we can review the scope and clarify the next steps.
          </p>
        </div>
      </section>
    </>
  );
}
