import Link from "next/link";
import Image from "@/components/SiteImage";
import { CtaBand } from "@/components/ui";
import { BlogPostHeader, JsonLd, Prose, RelatedPosts, articleJsonLd, breadcrumbJsonLd } from "@/components/BlogChrome";
import { getPost, postUrl } from "@/lib/blog";

const post = getPost("diaphragm-valve-rfq-en-13397-mss-sp-88-weir-straight-through-lining-diaphragm-records")!;
const p = "mt-4 text-sm leading-relaxed text-muted sm:text-base";
const h = "mt-12 text-xl font-bold";
const l = "text-accent underline underline-offset-4";
const th = "border border-line px-3 py-2 text-left font-semibold";
const td = "border border-line px-3 py-2 align-top";
const ul = "mt-4 list-disc space-y-2 pl-6 text-sm leading-relaxed text-muted sm:text-base";
const enPreview = "https://cdn.standards.iteh.ai/samples/1709/67b7b2646df045068a8fb47e1779f65a/SIST-EN-13397-2002.pdf";
const catalogue = "https://cranecpe.com/wp-content/uploads/CPE-SAUNDERS-IDV-24PG-BU-EN-A4-2025_06_15-web.pdf";
const catalogue2015 = "https://cranecpe.com/wp-content/uploads/CPE-SAUNDERS-IDV-60PG-BU-EN-LT-2015_09_09-web.pdf";
const manual = "https://cranecpe.com/wp-content/uploads/IOMSaundersIDVDiaphragmValves_General.pdf";

export default function Article() {
  return <>
    <BlogPostHeader post={post}/>
    <Prose post={post}>
      <p className={p}>A diaphragm valve RFQ should state the fluid with its concentration and solids, the pressure, vacuum and temperature cases, the size, the body type (weir or straight-through), the body material, the lining, the diaphragm material, the end connections and face-to-face length, the operator, and the tests and records. Ask every bidder for the working pressure of the complete valve at your design temperature. The flange rating does not give you that number, because the diaphragm or the lining may set a lower limit.</p>
      <p className={p}>This guide is for buyers of industrial diaphragm valves for acids, water treatment, slurries and utilities. Hygienic valves and all-plastic valves follow other standards and are not covered. Your process and piping engineers remain responsible for choosing the materials and the valve type.</p>
      <figure className="mt-8">
        <Image src={post.image} width={1200} height={675} sizes="(max-width: 768px) 100vw, 768px" className="h-auto w-full rounded-xl border border-line" alt="Diagram showing six parts of a diaphragm valve RFQ: fluid and duty, body type, body and lining, diaphragm, ends and operator, and tests and records."/>
        <figcaption className="mt-3 text-sm text-muted">Six parts of a diaphragm valve enquiry. The lining and the diaphragm need separate lines.</figcaption>
      </figure>
      <h2 id="standard" className={h}>Which standard should the RFQ name?</h2>
      <p className={p}>Two standards are common for metal-bodied valves. EN 13397:2001 covers flanged valves from DN 10 to DN 300, with PN 6, PN 10, PN 16, PN 25 and Class 150 designations, according to its <a className={l} href={enPreview} rel="noopener">published preview</a>. MSS SP-88:2021 is an American standard practice. <a className={l} href="https://www.dinmedia.de/en/standard/mss-sp-88/339695529" rel="noopener">DIN Media</a> lists it as current and describes valves for general liquid and gas service that close with a resilient diaphragm and seal equally in either flow direction.</p>
      <p className={p}>Give the edition as well as the number. A revision of the European standard is in progress: <a className={l} href="https://din.de/en/wdc-proj:din21:326067730" rel="noopener">DIN shows a 2026 draft</a>, prEN 13397, which covers lined and unlined bodies, adds Class 125 and extends flanged sizes to DN 500. A draft is not a purchase standard, so do not let a bidder quote to it unless your engineer has agreed.</p>
      <p className={p}>One point in EN 13397:2001 matters to every buyer. It says the diaphragm and lining materials shall be agreed between the manufacturer and the purchaser. An order that only says &quot;to EN 13397&quot; has therefore left both of those choices open.</p>
      <h2 id="body" className={h}>Weir or straight-through body?</h2>
      <p className={p}>In a weir valve the diaphragm closes onto a raised ridge in the body. In a straight-through valve it closes onto the body wall, and the bore stays largely open. The figures below come from <a className={l} href={catalogue} rel="noopener">one manufacturer&apos;s 2025 catalogue</a>. They show how the choice affects a quotation and are not limits for other makes.</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Question</th><th className={th}>Weir type</th><th className={th}>Straight-through type</th></tr></thead>
          <tbody>
            <tr><td className={td}>Typical duty</td><td className={td}>Corrosive fluids and utilities, on/off or control</td><td className={td}>Abrasive slurries, powders and high flow</td></tr>
            <tr><td className={td}>Solids</td><td className={td}>Up to 15%, depending on the process</td><td className={td}>High solids content</td></tr>
            <tr><td className={td}>Diaphragms listed</td><td className={td}>Rubber, or PTFE with a rubber backing</td><td className={td}>Rubber only</td></tr>
            <tr><td className={td}>Linings listed</td><td className={td}>Rubber, glass and plastics such as PFA, ETFE and PP</td><td className={td}>Rubber and glass</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>If your fluid is both abrasive and strongly acidic, the two columns pull in different directions. Send the solids content, particle size and full chemistry, and ask the bidder to explain the recommendation in writing.</p>
      <h2 id="pressure" className={h}>Why is the flange rating not the valve rating?</h2>
      <p className={p}>EN 13397:2001 bases the body and bonnet rating on the flange standards, then says the valve rating may be restricted by the lining or the diaphragm. The same 2025 catalogue shows how large the difference can be. These are its maximum working pressures for manual valves, before any reduction for temperature.</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Size</th><th className={th}>Weir, rubber diaphragm</th><th className={th}>Weir, PTFE diaphragm</th><th className={th}>Straight-through, rubber</th></tr></thead>
          <tbody>
            <tr><td className={td}>DN 50</td><td className={td}>16 bar</td><td className={td}>10 bar</td><td className={td}>10 bar</td></tr>
            <tr><td className={td}>DN 100</td><td className={td}>10 bar</td><td className={td}>10 bar</td><td className={td}>10 bar</td></tr>
            <tr><td className={td}>DN 150</td><td className={td}>10 bar</td><td className={td}>7 bar</td><td className={td}>6 bar</td></tr>
            <tr><td className={td}>DN 200</td><td className={td}>6 bar</td><td className={td}>6 bar</td><td className={td}>3.5 bar</td></tr>
            <tr><td className={td}>DN 300</td><td className={td}>4 bar</td><td className={td}>Not listed</td><td className={td}>3.5 bar</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>In that range, a DN 200 valve drilled for PN 10/16 flanges is a 6 bar valve at best. A line in a bill of quantities that reads &quot;DN 200, PN 16, rubber lined&quot; can be answered with a flange that fits and a valve that does not suit the line. Include the pump shut-off pressure, possible surge and the hydrotest pressure of the piping, and say whether the valve will be in place during that test. Actuated valves have their own limits, so ask for those separately.</p>
      <h2 id="materials" className={h}>How should the lining and diaphragm be specified?</h2>
      <p className={p}>Treat them as two separate parts. The lining protects the body. The diaphragm flexes at every operation, seals the valve and keeps the fluid away from the bonnet. A valve with a PFA lining and an unsuitable diaphragm is still the wrong valve. The temperatures below are general ranges for weir valve diaphragms in the 2025 catalogue. Chemistry, concentration and pressure can lower them.</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Diaphragm</th><th className={th}>General range</th><th className={th}>Uses the catalogue gives</th></tr></thead>
          <tbody>
            <tr><td className={td}>Natural rubber</td><td className={td}>-50 to 100 °C</td><td className={td}>Salts in water, diluted acids, abrasive duties</td></tr>
            <tr><td className={td}>Butyl</td><td className={td}>-40 to 130 °C</td><td className={td}>Diluted acids and alkalis, drinking water</td></tr>
            <tr><td className={td}>Nitrile</td><td className={td}>-20 to 100 °C</td><td className={td}>Lubricating and cutting oils</td></tr>
            <tr><td className={td}>FKM</td><td className={td}>-5 to 150 °C</td><td className={td}>Concentrated acids, aromatic solvents</td></tr>
            <tr><td className={td}>PTFE with EPM backing</td><td className={td}>-20 to 160 °C</td><td className={td}>Strong acids and alkalis at high temperature</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>The lining has its own range. The same source lists hard natural rubber on iron bodies up to 85 °C, butyl up to 110 °C and PFA up to 175 °C. It also warns that glass does not suit thermal cycling. The lower of the lining and diaphragm limits applies to the valve. For a PTFE diaphragm, ask for the backing material too. General rubber names are also too loose for a repeat order, because compounds differ between makers. Our <Link className={l} href={postUrl(getPost("o-ring-rfq-iso-3601-as568-size-compound-hardness-rgd-backup-rings-records")!)}>O-ring guide</Link> explains why a compound reference is safer than a polymer name.</p>
      <h2 id="vacuum-fire" className={h}>What should you say about vacuum and fire?</h2>
      <p className={p}>State any vacuum case, including vacuum caused by draining a tank or by steam condensing. It can need a different diaphragm. An <a className={l} href={catalogue2015} rel="noopener">earlier 2015 catalogue</a> from the same maker describes vacuum grade diaphragms with a steel stud, and extra nylon reinforcement from 4 inches upwards.</p>
      <p className={p}>Do not assume fire resistance. The maker&apos;s <a className={l} href={manual} rel="noopener">general instructions</a> say plainly that its valves are not firesafe. For hydrocarbon or toxic service, ask the responsible engineer whether a diaphragm valve is allowed by the piping class at all. A <Link className={l} href={postUrl(getPost("ball-valve-rfq-api-608-iso-17292-floating-trunnion-bore-seats-fire-safe-records")!)}>fire-tested ball valve</Link> or a <Link className={l} href={postUrl(getPost("plug-valve-rfq-api-599-lubricated-sleeved-lined-pattern-port-sealant-records")!)}>lined plug valve</Link> may be the specified type.</p>
      <h2 id="ends" className={h}>Will a replacement valve fit the existing gap?</h2>
      <p className={p}>Check the face-to-face length before anything else. EN 13397:2001 allows two series from EN 558 for straight flanged valves, series 1 and series 7. It also notes that series 7 dimensions of lined valves can exclude the lining thickness. Measure the gap between the pipe flanges, and ask whether the quoted length includes the lining on both faces. Then give the flange standard and drilling, the bolt length and whether gaskets are needed against a lined face.</p>
      <h2 id="checklist" className={h}>What should the RFQ include?</h2>
      <ul className={ul}>
        <li><strong>Fluid:</strong> full composition, concentration, solids and particle size, cleaning chemicals, and any steam or solvent flushing.</li>
        <li><strong>Conditions:</strong> normal, maximum and minimum pressure and temperature, vacuum, surge, and how often the valve operates.</li>
        <li><strong>Valve:</strong> quantity, size, standard and edition, body type, body material grade, lining, diaphragm material and backing.</li>
        <li><strong>Connections:</strong> flange standard and drilling, face-to-face series, or thread or weld-end details.</li>
        <li><strong>Operator:</strong> handwheel, position indicator, locking, or an actuator with its fail position, air pressure and maximum line pressure. The <Link className={l} href={postUrl(getPost("valve-actuator-replacement-rfq-compatibility")!)}>actuator guide</Link> lists the interface data.</li>
        <li><strong>Spares:</strong> number of diaphragms, grade code, manufacturing date and remaining shelf life at delivery.</li>
      </ul>
      <h2 id="records" className={h}>Which tests and records should you ask for?</h2>
      <p className={p}>Name the pressure test standard and the seat leakage rate. The catalogue used here tests to EN 12266-1, with a shell test at 1.5 times and a seat test at 1.1 times the maximum rated working pressure. Ask for the actual test pressures on the certificate, since a reduced valve rating also reduces the test. If your specification uses another standard, see the <Link className={l} href={postUrl(getPost("api-598-vs-iso-5208-valve-testing-buyers-guide")!)}>API 598 and ISO 5208 guide</Link>.</p>
      <p className={p}>For a lined body, request the lining inspection record, including the continuity test method and result if your specification requires one. For the diaphragm, ask for the grade, size and date marks. The 2025 catalogue shows these marks on the diaphragm itself, so they can be checked at receipt. Add body <Link className={l} href={postUrl(getPost("en-10204-material-certificates-explained")!)}>material certificates</Link>, bonnet bolt torque values and storage instructions. The maker&apos;s instructions advise storing weir valves open and straight-through valves almost closed, which keeps the diaphragm unstressed.</p>
      <h2 id="compare" className={h}>How should you compare diaphragm valve offers?</h2>
      <p className={p}>Put these items in one table before looking at price: body type, complete valve pressure at design temperature, lining material and thickness, diaphragm compound and backing, face-to-face length, actuator limit, and spare diaphragm price. The diaphragm is a wearing part, so its price and delivery time belong in the comparison. Reject an answer that repeats the PN number without giving the working pressure of the valve offered.</p>
      <p className={p}>To send a requirement, use the Oillinko <Link className={l} href="/oil-and-gas/equipment/valves/diaphragm-and-pinch-valves">diaphragm and pinch valves</Link> section or start from the <Link className={l} href="/">Oillinko catalogue</Link>. For a replacement, add photographs of the body markings and the old diaphragm. Enquiries are reviewed and routed manually; suitability, availability, manufacturing origin, conformity and commercial terms are confirmed for each request. This guide does not show that Oillinko supplies, or is linked to, the make cited here. Sources were read on 25 December 2026. Only the preview of EN 13397:2001 and the published summary of MSS SP-88 were reviewed, so check each requirement against the full edition your project uses.</p>
    </Prose>
    <RelatedPosts post={post}/>
    <JsonLd data={[articleJsonLd(post), breadcrumbJsonLd(post)]}/>
    <CtaBand/>
  </>;
}
