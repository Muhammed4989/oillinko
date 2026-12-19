import Link from "next/link";
import Image from "@/components/SiteImage";
import { CtaBand } from "@/components/ui";
import { BlogPostHeader, JsonLd, Prose, RelatedPosts, articleJsonLd, breadcrumbJsonLd } from "@/components/BlogChrome";
import { getPost, postUrl } from "@/lib/blog";

const post = getPost("o-ring-rfq-iso-3601-as568-size-compound-hardness-rgd-backup-rings-records")!;
const p = "mt-4 text-sm leading-relaxed text-muted sm:text-base";
const h = "mt-12 text-xl font-bold";
const l = "text-accent underline underline-offset-4";
const th = "border border-line px-3 py-2 text-left font-semibold";
const td = "border border-line px-3 py-2 align-top";
const ul = "mt-4 list-disc space-y-2 pl-6 text-sm leading-relaxed text-muted sm:text-base";

export default function Article() {
  return <>
    <BlogPostHeader post={post}/>
    <Prose post={post}>
      <p className={p}>An O-ring RFQ should give the size by a named standard and code (or the measured inside diameter and cross-section), the polymer and the specific compound or material specification, the hardness, the service fluid, pressure and temperature range, any rapid gas decompression or sour service qualification, whether back-up rings are needed, the quantity and packaging, and the records you expect. &quot;FKM O-ring 2-222&quot; names a size and a polymer family but not a compound, so two bidders can offer seals that fit the same groove and behave very differently in service.</p>
      <p className={p}>This guide is for maintenance, project and procurement teams buying O-rings for valves, pumps, wellhead equipment, instruments and hydraulic parts. It does not design a seal groove or select a material for a duty. Those decisions belong to the equipment manufacturer or the responsible engineer.</p>
      <figure className="mt-8">
        <Image src={post.image} width={1200} height={675} sizes="(max-width: 768px) 100vw, 768px" className="h-auto w-full rounded-xl border border-line" alt="Diagram showing six parts of an O-ring RFQ: size standard and code, compound and specification, hardness, service conditions, gas decompression and sour service, and back-up rings and records."/>
        <figcaption className="mt-3 text-sm text-muted">Six parts of an O-ring enquiry that let bidders quote the same seal.</figcaption>
      </figure>
      <h2 id="size" className={h}>How should the RFQ state the O-ring size?</h2>
      <p className={p}>Use a size standard and its code where the seal is a standard size, and quote the inside diameter (d1) and cross-section (d2) in millimetres as a check. Two size systems are common in oil and gas equipment:</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Item</th><th className={th}>ISO 3601-1</th><th className={th}>SAE AS568</th></tr></thead>
          <tbody>
            <tr><td className={td}>What it covers</td><td className={td}>Inside diameters, cross-sections, tolerances and designation codes for O-rings in fluid power systems</td><td className={td}>Inside diameters, cross-sections, tolerances and dash-number size codes for O-rings and straight-thread tube fitting boss gaskets</td></tr>
            <tr><td className={td}>Series or code</td><td className={td}>Series G (general industrial) and series A (aerospace), with a designation code for each size</td><td className={td}>Dash numbers such as 2-222 or 222</td></tr>
            <tr><td className={td}>Current edition seen</td><td className={td}>ISO 3601-1:2012 with Amendment 1:2019</td><td className={td}>AS568F, revised March 2020, reaffirmed January 2026</td></tr>
            <tr><td className={td}>What to add</td><td className={td}>Series, d1 and d2 in mm, and tolerance class if you need one</td><td className={td}>Dash number plus d1 and d2, so a metric bidder can check the match</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>The <a className={l} href="https://www.iso.org/standard/58043.html" rel="noopener">ISO 3601-1 listing</a> shows the 2012 edition, amended in 2019, as current; the standard also gives recommended tolerances for non-standard sizes in an annex. The <a className={l} href="https://saemobilus.sae.org/standards/as568f-aerospace-size-standard-o-rings" rel="noopener">SAE AS568F page</a> records the revision history back to 1971. Both say their dimensions suit any elastomer if suitable tooling is available. Tooling is often cut for a standard nitrile shrink rate, so ask whether the offered compound is moulded in tooling made for it, especially for fluorocarbon or perfluoroelastomer parts with tight tolerances.</p>
      <p className={p}>If the seal is not a standard size, or the drawing is missing, send the groove dimensions and the old seal&apos;s measured d1 and d2, and say that the measurements come from a used part. A swollen or compressed seal can mislead the size by a code or two. For a seal inside a pump or mechanical seal cartridge, the <Link className={l} href={postUrl(getPost("mechanical-seal-replacement-identification-rfq-guide")!)}>mechanical seal identification guide</Link> explains how to identify the assembly first.</p>
      <h2 id="compound" className={h}>Why is the polymer name not enough?</h2>
      <p className={p}>FKM, HNBR, NBR, FFKM and EPDM are polymer families. Within each family, manufacturers make many compounds with different fillers, cure systems and polymer grades, and those differences change chemical resistance, low-temperature behaviour, compression set and gas decompression performance. A trade name of a polymer also does not identify a compound. State one of these, in order of preference:</p>
      <ul className={ul}>
        <li>The equipment manufacturer&apos;s part number for the seal, if buying a like-for-like spare.</li>
        <li>The compound reference of the original seal manufacturer, with permission to offer an equivalent only if its data are supplied for review.</li>
        <li>A material specification your company or the equipment manufacturer uses, with its revision.</li>
        <li>If none of these exist, the polymer family plus the full service conditions, and ask each bidder to name its compound and give the datasheet.</li>
      </ul>
      <p className={p}>Ask bidders to name the compound on the quotation. Two offers that both say &quot;FKM 90&quot; are not yet comparable.</p>
      <h2 id="service" className={h}>Which service and hardness data does the bidder need?</h2>
      <ul className={ul}>
        <li>Fluids in contact, including treatment chemicals, inhibitors, methanol or glycol, and any cleaning or test media.</li>
        <li>Minimum and maximum temperature, including start-up and cold storage, not only normal operation.</li>
        <li>Pressure, whether it acts in one direction or both, and whether it cycles.</li>
        <li>Static or dynamic duty (reciprocating, rotating), and the clearance gap at the seal if known.</li>
        <li>Hardness in Shore A or IRHD; 70 and 90 are common, and hardness affects extrusion resistance and sealing force. The <Link className={l} href={postUrl(getPost("elastomer-hardness-reports-shore-a-irhd-acceptance")!)}>elastomer hardness report guide</Link> explains how a reported hardness relates to the test sample.</li>
      </ul>
      <h2 id="rgd" className={h}>When should the RFQ ask for rapid gas decompression or sour service qualification?</h2>
      <p className={p}>Elastomers absorb gas under pressure. When pressure falls fast, the dissolved gas can expand inside the seal and blister or split it. This is rapid gas decompression (RGD), also called explosive decompression. If the seal sees gas at high pressure and pressure can drop quickly, ask for a compound with a documented RGD test result.</p>
      <p className={p}><a className={l} href="https://standards.iteh.ai/catalog/standards/cen/93752b1b-bb35-43fb-8927-d21a0d29fb20/en-iso-23936-2-2011" rel="noopener">ISO 23936-2:2011</a> covers elastomers in contact with oil and gas production media and gives RGD test procedures in its normative Annex B. <a className={l} href="https://standards.globalspec.com/std/9966106/m-710" rel="noopener">NORSOK M-710</a> builds on ISO 23936-2:2011 and adds requirements of its own. There is no public register of qualified compounds; qualification is shown by a test report. Ask for:</p>
      <ul className={ul}>
        <li>The standard and edition used, and the test report for the exact compound offered, not the polymer family.</li>
        <li>The test conditions: gas mixture, pressure, temperature, number of cycles, decompression rate, and the cross-section and hardness of the test seal. A result on one cross-section does not automatically cover a larger one.</li>
        <li>The rating achieved and the acceptance criterion your project applies.</li>
        <li>For H2S service, the ageing test data the project requires. Elastomers sit outside the metallic scope of the <Link className={l} href={postUrl(getPost("nace-mr0175-iso-15156-sour-service-buyers-guide")!)}>NACE MR0175 / ISO 15156 sour service guide</Link>, so state the elastomer requirement separately.</li>
      </ul>
      <h2 id="backup" className={h}>When are back-up rings part of the order?</h2>
      <p className={p}>Under pressure an O-ring can be pushed into the clearance gap between mating parts and nibbled away. Whether it extrudes depends on pressure, the gap and the hardness. Apple Rubber&apos;s <a className={l} href="https://applerubber.com/seal-design-guide/operating-environment-factors/use-of-backup-rings" rel="noopener">guide to back-up rings</a> gives the three options: raise the hardness, reduce the gap, or add back-up rings. It shows a 70 Shore A ring at 1,000 psi with a 0.016 in diametral gap as unacceptable, and an 80 Shore A ring at the same conditions as acceptable on its chart, and it prefers two back-up rings, one each side, so the gap stays blocked whichever way pressure acts.</p>
      <p className={p}>If the existing assembly uses back-up rings, list them as separate items: type (solid, split or spiral), material such as PTFE or PEEK, size, and quantity per seal. Ask whether a seal kit includes them, because kits are often quoted without.</p>
      <h2 id="records" className={h}>Which records should be requested?</h2>
      <ul className={ul}>
        <li>Certificate of conformity naming the size code, compound reference, hardness and batch or lot number.</li>
        <li>Cure date or manufacture date (often given as quarter and year) on the package; the <Link className={l} href={postUrl(getPost("elastomer-seal-storage-shelf-life-records-buyers")!)}>elastomer seal storage and shelf-life guide</Link> covers storage evidence and remaining life.</li>
        <li>Compound datasheet with test results for hardness, tensile properties, compression set and fluid ageing, with the methods used.</li>
        <li>RGD and sour service test reports where required, as above.</li>
        <li>Dimensional inspection results if you buy critical or non-standard sizes, and the acceptance level for surface imperfections you apply.</li>
        <li>Packaging: individually bagged and labelled, protected from light and ozone, and not strung on wire or hooks that leave a permanent set.</li>
      </ul>
      <h2 id="comparing" className={h}>How should you compare O-ring quotations?</h2>
      <p className={p}>Put each offer in one table: size code and d1 × d2, compound name and polymer, hardness, temperature range claimed by the manufacturer, RGD and sour service evidence, back-up rings included or not, documents, minimum order quantity, packaging, manufacturing origin, delivery and validity. Treat &quot;equivalent&quot; offers as a technical query to be answered with data, not as a match. If you change the requirement after enquiry, send the change to every bidder, as the <Link className={l} href={postUrl(getPost("equipment-rfq-revision-control-bid-clarifications")!)}>RFQ revision control guide</Link> describes.</p>
      <p className={p}>To send an enquiry, see the Oillinko <Link className={l} href="/oil-and-gas/equipment/gaskets-seals/o-rings-and-packing">O-rings and packing</Link> section, the <Link className={l} href={postUrl(getPost("gaskets-and-sealing-products-explained")!)}>gaskets and sealing products overview</Link>, or start from the <Link className={l} href="/">Oillinko catalogue</Link>. Enquiries are reviewed and routed manually; suitability, availability, manufacturing origin, conformity and commercial terms are confirmed for each request. This guide does not show that Oillinko or any listed company supplies a particular seal. Standard listings and the manufacturer guide were checked on 19 December 2026; the full standard texts were not reviewed here, so confirm requirements against the edition your project applies.</p>
    </Prose>
    <RelatedPosts post={post}/>
    <JsonLd data={[articleJsonLd(post), breadcrumbJsonLd(post)]}/>
    <CtaBand/>
  </>;
}
