import Link from "next/link";
import Image from "@/components/SiteImage";
import { CtaBand } from "@/components/ui";
import { BlogPostHeader, JsonLd, Prose, RelatedPosts, articleJsonLd, breadcrumbJsonLd } from "@/components/BlogChrome";
import { getPost, postUrl } from "@/lib/blog";

const post = getPost("verify-api-monogram-license-composite-list-status-scope-marking-supplier-records")!;
const p = "mt-4 text-sm leading-relaxed text-muted sm:text-base";
const h = "mt-12 text-xl font-bold";
const l = "text-accent underline underline-offset-4";
const th = "border border-line px-3 py-2 text-left font-semibold";
const td = "border border-line px-3 py-2 align-top";
const ul = "mt-4 list-disc space-y-2 pl-6 text-sm leading-relaxed text-muted sm:text-base";
const list = "https://compositelist.api.org/";
const annex = "https://www.api.org/-/media/files/certification/monogram-apiqr/0_api-monogram-apiqr/resources/api_spec_q1_edition_10_annex_a_20231027.pdf";
const fm002 = "https://www.api.org/-/media/Files/Certification/Monogram-APIQR/0_API-Monogram-APIQR/Resources/FM-002_Monogram_Program_Requirements_Rev_19_20260212.pdf";
const marks = "https://www.api.org/-/media/Files/Certification/Monogram-APIQR/0_API-Monogram-APIQR/Resources/WI-2006_Guidance_on_the_Monogram_and_APIQR%20Marks_20260225.pdf";
const fraud = "https://www.api.org/products-and-services/api-monogram-and-apiqr/fraud-alerts";
const back = "https://www.api.org/-/media/Files/Certification/Monogram-APIQR/0_API-Monogram-APIQR/Resources/FM-3068_Request_for_Permission_to_Return_Product_and_Apply_the_API_Monogram_20250625.pdf";

export default function Article() {
  return <>
    <BlogPostHeader post={post}/>
    <Prose post={post}>
      <p className={p}>To verify an API Monogram license, search the license number in the <a className={l} href={list} rel="noopener">API Composite List</a>, not in the supplier&apos;s PDF. Confirm that the status is Active, that the listed company and site match the factory that will make your order, and that the license covers your product and API specification. When the goods arrive, check that the Monogram, license number and date of manufacture are marked together. Then save dated evidence of each check.</p>
      <p className={p}>This guide is for buyers of wellhead equipment, valves, pipe and other products made to API specifications. It explains what a license proves, what it does not prove, and what to keep in the supplier file.</p>
      <figure className="mt-8">
        <Image src={post.image} width={1200} height={675} sizes="(max-width: 768px) 100vw, 768px" className="h-auto w-full rounded-xl border border-line" alt="Diagram showing six checks for an API Monogram license: number, status, site, product scope, marking, and saved evidence."/>
        <figcaption className="mt-3 text-sm text-muted">Six checks that connect a license to the goods you are buying.</figcaption>
      </figure>
      <h2 id="monogram-q1-iso" className={h}>What is the difference between API Monogram, API Q1 and ISO 9001?</h2>
      <p className={p}>Suppliers often present these three as one &quot;API certificate&quot;. They answer different questions.</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Claim</th><th className={th}>What it covers</th><th className={th}>What it does not show</th></tr></thead>
          <tbody>
            <tr><td className={td}>API Monogram license, for example 6A-XXXX</td><td className={td}>One site may mark listed new products to a named API specification</td><td className={td}>That every item from that site is monogrammed, or that your order meets your own extra requirements</td></tr>
            <tr><td className={td}>API Spec Q1 registration, for example Q1-XXXX</td><td className={td}>The quality management system of the registered organization</td><td className={td}>Permission to put the Monogram on a product</td></tr>
            <tr><td className={td}>ISO 9001 certificate</td><td className={td}>A general quality management system within a stated scope</td><td className={td}>Conformity of any product to an API specification</td></tr>
            <tr><td className={td}>&quot;Made to API 6A&quot; with no license</td><td className={td}>The manufacturer&apos;s own statement</td><td className={td}>Any license or audit by API</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>The last row is not automatically a false claim. <a className={l} href={annex} rel="noopener">Annex A of API Spec Q1</a> says any manufacturer may claim that its products meet API requirements without monogramming them, but only a licensee can apply the Monogram. If you need the Monogram, write that in the RFQ. For the third row, use the <Link className={l} href={postUrl(getPost("iso-9001-certificate-verification-equipment-rfq")!)}>ISO 9001 certificate verification guide</Link>.</p>
      <h2 id="status" className={h}>What do the Composite List statuses mean?</h2>
      <p className={p}>API describes the list as a real-time directory. You can search by company name, certification number, specification, product, status and country. Its published definitions can be read like this at bid stage:</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Status</th><th className={th}>API&apos;s meaning, shortened</th><th className={th}>Suggested buyer action</th></tr></thead>
          <tbody>
            <tr><td className={td}>Active</td><td className={td}>The location holds a valid license or registration</td><td className={td}>Go on to check site and scope</td></tr>
            <tr><td className={td}>Applicant</td><td className={td}>Applied, audit pending, not authorized to use the marks</td><td className={td}>Treat as unlicensed today</td></tr>
            <tr><td className={td}>Suspended or Inactive</td><td className={td}>Temporarily paused, not authorized to use the marks</td><td className={td}>Hold the award and ask for the reason and expected date</td></tr>
            <tr><td className={td}>Expired, Canceled or Withdrawn</td><td className={td}>Not renewed, revoked or no longer valid</td><td className={td}>Do not accept as a current license</td></tr>
            <tr><td className={td}>Transitioned</td><td className={td}>Updated because of a new edition of the specification; not a loss of certification</td><td className={td}>Find the current entry and confirm the edition</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>Look up the status again before you place the order and again before shipment. An active result in January says nothing about a product finished in June.</p>
      <h2 id="site" className={h}>Does the license cover the factory making your order?</h2>
      <p className={p}>This is an easy check to miss. Annex A states that the Monogram and license number are site-specific and may be applied only at the licensed facility. A group with four plants may hold a license at one of them. Ask each bidder to name the manufacturing address for each line item, then compare it with the address on the list.</p>
      <p className={p}>A trading company needs a different question. API&apos;s <a className={l} href={fm002} rel="noopener">program requirements</a> say that a facility limited to buying, selling or distributing finished products cannot be licensed. The same applies to one that only does final inspection and testing, or only repairs used equipment. So a trader should offer the manufacturer&apos;s license, not its own, and should say who the manufacturer is before award. The <Link className={l} href={postUrl(getPost("how-to-evaluate-and-vet-an-equipment-trading-company")!)}>trading company review guide</Link> covers the other checks. For repaired equipment, API runs a separate Repair and Remanufacture program, so a new-product license is not the right evidence.</p>
      <h2 id="scope" className={h}>Does the license cover your product?</h2>
      <p className={p}>A license is tied to a specification and to listed product types. A plant licensed under API 6A for one type of equipment may not be licensed for the type you need. Compare the products on the Composite List entry with your line items, one by one. If the wording is unclear, ask the bidder for its Certificate of Authority and ask API to confirm.</p>
      <p className={p}>The license also does not choose your requirements for you. Specification level, material class, temperature class and extra tests still belong in the data sheet. The <Link className={l} href={postUrl(getPost("api-6a-psl-pr-levels-wellhead-equipment-buyers-guide")!)}>API 6A PSL and PR guide</Link> shows how to state them.</p>
      <h2 id="marking" className={h}>What should the marking on the product show?</h2>
      <p className={p}>At receiving inspection, compare the item with the order and with the saved Composite List entry. Under API&apos;s rules:</p>
      <ul className={ul}>
        <li>the Monogram is always used with the license number and the date of manufacture;</li>
        <li>the license number sits close to the Monogram and is never used without it;</li>
        <li>the date shows at least two digits for the month and two for the year, such as 05-12 for May 2012, unless the product specification says otherwise;</li>
        <li>the marking refers to the API document, such as API 6A or API 600;</li>
        <li>if another company&apos;s name is also marked, the licensee&apos;s name is closer to the Monogram and larger.</li>
      </ul>
      <p className={p}>API&apos;s <a className={l} href={marks} rel="noopener">guidance on its marks</a> shows correct and incorrect examples. It lists the API company logo used in place of the Monogram as improper use. A break in the diamond outline is acceptable on a product when the marking method causes it, so do not reject an item for that alone.</p>
      <p className={p}>Next, compare the date of manufacture with the license dates on the list. API publishes past and present licenses with status and relevant dates. If a product is dated in a period when the license was not active, hold the item and ask API and the manufacturer in writing.</p>
      <h2 id="warning-signs" className={h}>Which warning signs should stop an award?</h2>
      <ul className={ul}>
        <li>The certificate number is missing from the list or belongs to another company.</li>
        <li>The company name matches, but the address does not.</li>
        <li>The bidder shows a Q1 or ISO 9001 certificate when asked for a Monogram license.</li>
        <li>The Monogram appears on test reports, contracts or shipping papers. API does not allow licensees to use it there to suggest API approval.</li>
        <li>The bidder offers to add the Monogram after delivery. API allows a returned product to be marked only at the licensed facility, with a written exception for each case, and <a className={l} href={back} rel="noopener">not if it has been used in service</a>.</li>
      </ul>
      <p className={p}>API also publishes <a className={l} href={fraud} rel="noopener">fraud alerts and a list of facilities</a> that are not licensed or registered. Check it, but remember that a company missing from that page has not been cleared. If a result looks wrong, ask API before you accuse a supplier, because names and addresses do change.</p>
      <h2 id="limits" className={h}>Does the Monogram replace inspection?</h2>
      <p className={p}>No. By applying the mark, the licensee warrants to API and to purchasers that the product conforms. API&apos;s agreement also says its audits do not relieve the licensee of responsibility for product quality. API does not inspect your order. Keep the inspection and test plan, <Link className={l} href={postUrl(getPost("heat-number-traceability-mill-certificates")!)}>heat number traceability</Link>, material certificates and any <Link className={l} href={postUrl(getPost("third-party-inspection-tpi-oil-and-gas-equipment")!)}>third-party inspection</Link> that the risk justifies.</p>
      <p className={p}>You also do not need the same depth for every line. Many companies set the rule by consequence: full checks for pressure-containing and safety items, a simple status check for low-risk items. Your engineering and quality teams should own that rule.</p>
      <h2 id="records" className={h}>What should the supplier qualification file contain?</h2>
      <ul className={ul}>
        <li>license number, specification and product scope;</li>
        <li>legal name and site address, as listed and as quoted;</li>
        <li>status, date and time of the check, and the name of the checker;</li>
        <li>a saved copy or screenshot of the Composite List entry;</li>
        <li>repeat checks at order and before shipment;</li>
        <li>photographs of the marking, linked to serial numbers and order lines;</li>
        <li>differences found, who answered them, and the written answer;</li>
        <li>any nonconformance report. API asks customers to report problems with monogrammed products.</li>
      </ul>
      <h2 id="rfq-wording" className={h}>What can you write in the RFQ?</h2>
      <p className={p}>Adapt this wording with your quality team: &quot;Items 1 to 4 shall bear the API Monogram under API Specification [number], [edition]. The bidder shall state the licensee name, license number, licensed product type and manufacturing address for each item. The license shall be Active on the API Composite List at bid, at order and on the date of manufacture. The bidder shall notify the buyer at once of any change in status.&quot;</p>
      <p className={p}>If the Monogram is preferred but not essential, say so and ask for a separate price. That keeps offers comparable and avoids late arguments.</p>
      <h2 id="enquiry" className={h}>Where can you send an API equipment requirement?</h2>
      <p className={p}>Browse the <Link className={l} href="/oil-and-gas">Oillinko oil and gas catalogue</Link> or send the specification, quantities and Monogram requirement through the <Link className={l} href="/rfq">request for quotation page</Link>. Enquiries are reviewed and routed manually. Oillinko does not claim an API license of its own, and license status, product scope and availability must be verified for each offer.</p>
      <p className={p}>API sources were read on 30 December 2026, including program requirements FM-002 revision 19. API can revise its program, so use the current documents. Suggested actions, warning signs without a link and the sample wording are general procurement practice, not API rules or legal advice.</p>
    </Prose>
    <RelatedPosts post={post}/>
    <JsonLd data={[articleJsonLd(post), breadcrumbJsonLd(post)]}/>
    <CtaBand/>
  </>;
}
