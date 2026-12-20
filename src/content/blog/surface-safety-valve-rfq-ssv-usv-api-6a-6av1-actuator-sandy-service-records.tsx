import Link from "next/link";
import Image from "@/components/SiteImage";
import { CtaBand } from "@/components/ui";
import { BlogPostHeader, JsonLd, Prose, RelatedPosts, articleJsonLd, breadcrumbJsonLd } from "@/components/BlogChrome";
import { getPost, postUrl } from "@/lib/blog";

const post = getPost("surface-safety-valve-rfq-ssv-usv-api-6a-6av1-actuator-sandy-service-records")!;
const p = "mt-4 text-sm leading-relaxed text-muted sm:text-base";
const h = "mt-12 text-xl font-bold";
const l = "text-accent underline underline-offset-4";
const th = "border border-line px-3 py-2 text-left font-semibold";
const td = "border border-line px-3 py-2 align-top";
const ul = "mt-4 list-disc space-y-2 pl-6 text-sm leading-relaxed text-muted sm:text-base";
const ecfr = "https://www.ecfr.gov/current/title-30/chapter-II/subchapter-B/part-250/subpart-H";

export default function Article() {
  return <>
    <BlogPostHeader post={post}/>
    <Prose post={post}>
      <p className={p}>A surface safety valve (SSV) RFQ should state the device and where it sits, the valve size, end connections, rated working pressure, temperature classification, material class and product specification level under API Specification 6A, the actuator type and the supply available to it, the closing requirement from your safety analysis, any sandy service validation class under API 6AV1, the accessories, and the records you expect. &quot;3 1/16 in 5,000 psi SSV&quot; gives a size and a pressure, but two bidders can offer valves and actuators that differ in every one of those other points.</p>
      <p className={p}>This guide is for operators, maintenance teams and buyers ordering SSVs, underwater safety valves (USVs) and boarding shutdown valves (BSDVs), or their actuators and spares. It does not decide where safety valves go, how fast they must close or how often they are tested. Those come from the facility safety analysis, the operator&apos;s procedures and the regulator that applies to the installation.</p>
      <figure className="mt-8">
        <Image src={post.image} width={1200} height={675} sizes="(max-width: 768px) 100vw, 768px" className="h-auto w-full rounded-xl border border-line" alt="Diagram showing six parts of a surface safety valve RFQ: duty and location, valve rating, actuator, validation, accessories and records."/>
        <figcaption className="mt-3 text-sm text-muted">Six parts of an SSV enquiry that let bidders quote the same valve and actuator.</figcaption>
      </figure>
      <h2 id="device" className={h}>Which device is being bought: SSV, USV or BSDV?</h2>
      <p className={p}>All three are automatically actuated valves that close when their control supply is lost, and all three are often bought as a valve body with a fail-closed actuator. Name the device in the first line of the RFQ, because the location changes the rating, the validation and the documents. In the United States offshore regulations, <a className={l} href={`${ecfr}/subject-group-ECFR6ff69f6ab1ac891/section-250.802`} rel="noopener">30 CFR 250.802</a> requires SSVs, BSDVs, USVs and their actuators to meet API Specification 6A and API Standard 6AV1, and <a className={l} href={`${ecfr}/subject-group-ECFR5a68e09c952e7f4/section-250.833`} rel="noopener">30 CFR 250.833</a> allows a production master or wing valve on a subsea tree to qualify as a USV under the same two documents.</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Device</th><th className={th}>Typical location</th><th className={th}>What to add to the RFQ</th></tr></thead>
          <tbody>
            <tr><td className={td}>SSV</td><td className={td}>Surface wellhead, normally in the Christmas tree</td><td className={td}>Tree drawing or valve position, well fluids and shut-in pressure, whether wireline or coiled tubing passes through the bore</td></tr>
            <tr><td className={td}>USV</td><td className={td}>Subsea tree, often a production master or wing valve</td><td className={td}>Subsea tree supplier&apos;s interface data, control system and hydraulic fluid, water depth; usually bought through the tree supplier</td></tr>
            <tr><td className={td}>BSDV</td><td className={td}>Pipeline boarding a platform</td><td className={td}>Pipeline design pressure, line size and wall, flow direction, and the pipeline valve specification your project applies</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>A subsurface safety valve (SSSV) installed in the tubing is a different product covered by API Specification 14A; do not mix it into an SSV enquiry.</p>
      <h2 id="valve" className={h}>Which valve data does the bidder need?</h2>
      <p className={p}>The valve body is API 6A equipment, so state the same ratings you would give for any tree valve. The <Link className={l} href={postUrl(getPost("api-6a-psl-pr-levels-wellhead-equipment-buyers-guide")!)}>API 6A PSL and PR levels guide</Link> explains how those levels are chosen; the <Link className={l} href={postUrl(getPost("wellhead-and-christmas-tree-equipment-explained")!)}>wellhead and Christmas tree overview</Link> shows where the valve sits.</p>
      <ul className={ul}>
        <li>Nominal size and bore, and whether a full bore is needed for wireline, plugs or coiled tubing.</li>
        <li>End connections: API 6A flange size and rated pressure, ring gasket type, or studded ends, matching the tree they bolt to.</li>
        <li>Rated working pressure and temperature classification letter, taken from the well data rather than from the old valve&apos;s nameplate alone.</li>
        <li>Material class, and for H2S service the sour service requirement. The <Link className={l} href={postUrl(getPost("nace-mr0175-iso-15156-sour-service-buyers-guide")!)}>NACE MR0175 / ISO 15156 guide</Link> explains what to ask for.</li>
        <li>Product specification level (PSL) and performance requirement (PR) level your project specifies.</li>
        <li>Well fluids, sand production, and any treatment chemicals that reach the valve.</li>
      </ul>
      <h2 id="actuator" className={h}>What should the RFQ say about the actuator?</h2>
      <p className={p}>The actuator holds the valve open against a spring or stored energy and lets it close when the supply is vented. Its sizing depends on the valve, the well pressure and the supply you can give it, so the bidder needs:</p>
      <ul className={ul}>
        <li>Type: pneumatic piston or diaphragm, or hydraulic.</li>
        <li>Supply medium (instrument air, nitrogen, treated gas or hydraulic fluid) and the minimum and maximum supply pressure at the actuator.</li>
        <li>Fail action: fail-closed, and the closing time or closing requirement your safety analysis sets, measured from loss of supply.</li>
        <li>Whether the actuator must close against wireline or coiled tubing in the bore. If it must, say what size and type, and ask for the test evidence for that case rather than a general statement.</li>
        <li>Manual opening or lock-open device, and how it is prevented from staying in place after maintenance.</li>
        <li>Position indication and limit switches, with hazardous area classification, certification and cable entries. The <Link className={l} href={postUrl(getPost("ex-cable-gland-rfq-protection-type-armour-thread-ip-certificate-records")!)}>Ex cable gland guide</Link> covers the cable side.</li>
        <li>Any heat-sensitive device or fusible element your shutdown system uses, and the coating and ambient temperature range for the site.</li>
      </ul>
      <p className={p}>If you are replacing only the actuator, send the valve manufacturer, model, size, bonnet interface and stem data. A different actuator on an existing valve body can change what was validated, so ask the bidder to say whether the combination is covered by an existing validation; the <Link className={l} href={postUrl(getPost("valve-actuator-replacement-rfq-compatibility")!)}>valve actuator replacement guide</Link> lists the interface data in general.</p>
      <h2 id="validation" className={h}>When does the RFQ need API 6AV1 sandy service validation?</h2>
      <p className={p}>API Standard 6AV1, third edition July 2018, is titled <em>Validation of Safety and Shutdown Valves for Sandy Service</em>. Standard listings describe Class II and Class III validation for API 6A SSVs, USVs and BSDVs where sand can be expected to cause valve failure; Class III adds validation of the bonnet assembly including stem seals, and a Class III result also covers Class II. Earlier editions referred to standard service as Class I. A BSI listing dated January 2026 may indicate a newer edition, so ask bidders to state the edition used.</p>
      <p className={p}>In US offshore waters, 30 CFR 250.802 requires the design to be tested by an independent test agency under API 6AV1, and the validation and functional tests to be performed by an API-licensed test agency. Other jurisdictions and operators set their own rules, so state the requirement that applies to your installation. Ask for:</p>
      <ul className={ul}>
        <li>The validation report naming the test agency, the edition, the class achieved and the valve and actuator models, sizes and pressure ratings it covers.</li>
        <li>A statement of how the offered valve relates to the tested one, if the report covers a product family rather than the exact model.</li>
        <li>Confirmation that no design change has been made since validation; the same regulation requires requalification after manufacturer design changes.</li>
      </ul>
      <h2 id="repair" className={h}>Can an existing SSV be repaired instead of replaced?</h2>
      <p className={p}>Often yes, but the rules for repair are stricter than for ordinary valves. Under 30 CFR 250.802(d), a non-certified device already in service may stay in service, but if it needs offsite repair, remanufacture or hot work such as welding it must be replaced with conforming equipment. The same section requires qualified parts, procedures and personnel for repair or redress. Installation, maintenance and repair offshore are covered by API Standard 6AV2, first edition March 2014. For a repair enquiry, send the nameplate, the last test records and the failure description, and ask whether the repairer works to the original manufacturer&apos;s parts and procedures.</p>
      <h2 id="records" className={h}>Which records should be requested?</h2>
      <ul className={ul}>
        <li>API 6A documentation for the valve body: marking, PSL and PR, material class, temperature class, hydrostatic shell and seat test records, and material certificates.</li>
        <li>Actuator records: functional test results, including opening and closing tests at the stated supply pressure, and the spring or stored-energy data.</li>
        <li>The API 6AV1 validation report or certificate where required, as above.</li>
        <li>Hazardous area certificates for switches and solenoids, and the wiring and pneumatic or hydraulic schematic.</li>
        <li>Installation, operation and maintenance manual, recommended spares and redress kits.</li>
        <li>The manufacturer&apos;s contact for failure reports. In US offshore waters, <a className={l} href={`${ecfr}/subject-group-ECFR6ff69f6ab1ac891/section-250.803`} rel="noopener">30 CFR 250.803</a> points to the failure reporting clause 10.20.7.4 of API 6A and requires written notice to the manufacturer within 30 days, and 250.802(e) requires the records to be kept until one year after decommissioning.</li>
      </ul>
      <h2 id="comparing" className={h}>How should you compare SSV quotations?</h2>
      <p className={p}>Put each offer in one table: device, size and bore, end connections, rated pressure, temperature class, material class, PSL and PR, actuator type and supply range, closing data, wireline cutting evidence if required, API 6AV1 class and report, accessories and their certificates, documents, manufacturing origin, delivery and validity. An offer that omits the validation report or names a different actuator is not yet comparable. If the safety valve is part of a wider package, read it with the <Link className={l} href={postUrl(getPost("production-choke-rfq-api-6a-positive-adjustable-orifice-trim-ratings-records")!)}>production choke RFQ guide</Link>, which uses the same API 6A ratings, and with the <Link className={l} href={postUrl(getPost("sil-rated-instruments-valves-rfq-safety-manual-certificate-proof-test-records")!)}>SIL-rated instruments and valves guide</Link> if the valve is part of a safety instrumented function.</p>
      <p className={p}>To send an enquiry, see the Oillinko <Link className={l} href="/oil-and-gas/equipment/wellhead-production-equipment/wellheads-and-christmas-trees">wellheads and Christmas trees</Link> section, the <Link className={l} href="/oil-and-gas/equipment/wellhead-production-equipment/production-spares-and-seal-kits">production spares and seal kits</Link> section for redress kits, or start from the <Link className={l} href="/">Oillinko catalogue</Link>. Enquiries are reviewed and routed manually; suitability, availability, manufacturing origin, conformity and commercial terms are confirmed for each request. This guide does not show that Oillinko or any listed company supplies a particular valve. The regulation text was read on eCFR and the API document titles and editions were taken from the incorporation list in 30 CFR 250.198 and public listings on 20 December 2026; the API texts themselves were not reviewed here, so confirm requirements against the edition your project applies.</p>
    </Prose>
    <RelatedPosts post={post}/>
    <JsonLd data={[articleJsonLd(post), breadcrumbJsonLd(post)]}/>
    <CtaBand/>
  </>;
}
