import Link from "next/link";
import Image from "@/components/SiteImage";
import { CtaBand } from "@/components/ui";
import { BlogPostHeader, JsonLd, Prose, RelatedPosts, articleJsonLd, breadcrumbJsonLd } from "@/components/BlogChrome";
import { getPost, postUrl } from "@/lib/blog";

const post = getPost("process-package-skid-rfq-upstream-downstream-battery-limits-guarantee-fat-records")!;
const p = "mt-4 text-sm leading-relaxed text-muted sm:text-base";
const h = "mt-12 text-xl font-bold";
const l = "text-accent underline underline-offset-4";
const th = "border border-line px-3 py-2 text-left font-semibold";
const td = "border border-line px-3 py-2 align-top";
const ul = "mt-4 list-disc space-y-2 pl-6 text-sm leading-relaxed text-muted sm:text-base";
const b313 = "https://www.asme.org/codes-standards/find-codes-standards/b31-3-process-piping";
const pip = "https://standards.globalspec.com/std/10161280/pip-rese001";
const fat = "https://webstore.iec.ch/en/publication/67572";
const pedDef = "https://www.legislation.gov.uk/eudr/2014/68/article/2";
const pedAssess = "https://www.legislation.gov.uk/eudr/2014/68/article/14";
const machinery = "https://single-market-economy.ec.europa.eu/sectors/mechanical-engineering/machinery_en";
const incorporation = "https://eur-lex.europa.eu/EN/legal-content/summary/machinery-safety-requirements.html";

export default function Article() {
  return <>
    <BlogPostHeader post={post}/>
    <Prose post={post}>
      <p className={p}>A process package RFQ should state the feed conditions, the outlet result the package must achieve, the battery limits, the utilities available on site, the design codes, the control interface, the tests before shipment and the documents to be delivered. A title such as &quot;gas dehydration skid, 20 MMscfd&quot; gives none of these. Bidders will then price different equipment, and the cheapest offer is often the one that leaves the most work to you.</p>
      <p className={p}>This guide is for buyers of upstream and downstream oil and gas process packages: separation, dehydration, chemical injection, fuel gas, desalting, vapor recovery and similar skid-mounted units. It covers what the enquiry must say. The process design itself belongs to your process engineer or to the package designer you appoint.</p>
      <figure className="mt-8">
        <Image src={post.image} width={1200} height={675} sizes="(max-width: 768px) 100vw, 768px" className="h-auto w-full rounded-xl border border-line" alt="Diagram showing six parts of a process package RFQ: feed cases, outlet guarantee, battery limits, codes and region, tests, and records."/>
        <figcaption className="mt-3 text-sm text-muted">Six parts of a process package enquiry. A gap in any one of them returns later as a change order.</figcaption>
      </figure>
      <h2 id="upstream-downstream" className={h}>What is the difference between upstream and downstream process packages?</h2>
      <p className={p}>Upstream packages work close to the wells. They receive a feed that changes as the field ages, and they often stand on remote or offshore sites. Downstream packages work inside refineries, gas plants and terminals. Their feed is usually steadier, but they must fit existing units, utilities and site standards. The same equipment type can appear on both sides, so describe the duty and not only the package name.</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Question</th><th className={th}>Typical upstream package</th><th className={th}>Typical downstream package</th></tr></thead>
          <tbody>
            <tr><td className={td}>Examples</td><td className={td}>Test and production separation, glycol dehydration, wellhead chemical injection, produced water treatment</td><td className={td}>Crude desalting, amine treating, sulfur recovery, additive dosing, vapor recovery</td></tr>
            <tr><td className={td}>Feed data</td><td className={td}>Early, peak and late-life cases, water cut, slugs, sand, H2S and CO2</td><td className={td}>Normal, turndown and upset cases, feedstock changes, contaminants</td></tr>
            <tr><td className={td}>Utilities</td><td className={td}>May be limited to gas, solar or generator power</td><td className={td}>Steam, cooling water, nitrogen and instrument air, each at a stated tie-in</td></tr>
            <tr><td className={td}>Main constraint</td><td className={td}>Weight, lifting, road or vessel access, few operators</td><td className={td}>Plot space, tie-in window, existing control system</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>These are common patterns, not rules. An onshore gas plant with full utilities may look more like the right-hand column.</p>
      <h2 id="feed" className={h}>Which feed data does a package bidder need?</h2>
      <p className={p}>Give flow, pressure, temperature and composition for each operating case, and name the case that governs. Include the minimum flow, because a unit sized only for the maximum may perform poorly at turndown. State contaminants such as H2S, CO2, mercury, salt, sand and wax, even when the value is &quot;not measured&quot;. Say whether gas volumes are at standard or normal conditions, and define the reference pressure and temperature.</p>
      <p className={p}>If a laboratory analysis exists, attach it with its sampling date and location. For vessels inside the package, the <Link className={l} href={postUrl(getPost("oil-gas-separator-rfq-api-12j-process-data-internals-vessel-records")!)}>oil and gas separator guide</Link> lists the process data in more detail.</p>
      <h2 id="guarantee" className={h}>How should the performance guarantee be written?</h2>
      <p className={p}>Write a result that can be measured at the outlet, with the conditions under which it applies. &quot;Dry gas&quot; is not a guarantee. A water dew point is one only when the pressure, the feed range and the measuring method are stated with it. The same applies to outlet salt in crude, droplet carryover, H2S content or dosing accuracy.</p>
      <ul className={ul}>
        <li><strong>Result:</strong> the outlet value and its unit.</li>
        <li><strong>Conditions:</strong> feed cases, pressure and temperature for which it is valid.</li>
        <li><strong>Consumption:</strong> power, fuel, steam, chemicals and allowed pressure drop at that result.</li>
        <li><strong>Proof:</strong> who tests, with which method, for how long, and when after start-up.</li>
        <li><strong>Remedy:</strong> what the seller must do if the result is missed. Your contract adviser should set this.</li>
      </ul>
      <h2 id="battery-limits" className={h}>What are battery limits, and why do they change the price?</h2>
      <p className={p}>Battery limits are the physical points where the package supplier&apos;s scope stops and yours begins. They exist for piping, power, signals, drains, vents, foundations and access. Mark them on a drawing and repeat them in a table. Each connection needs a number, size, rating, facing, position and allowable load.</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Item</th><th className={th}>Question to settle in the RFQ</th></tr></thead>
          <tbody>
            <tr><td className={td}>Process piping</td><td className={td}>Does scope end at a flange on the skid edge? Who supplies the mating flange, gasket and bolts?</td></tr>
            <tr><td className={td}>Relief and drains</td><td className={td}>Are relief valves included? Are the discharges joined in one header or left as single connections?</td></tr>
            <tr><td className={td}>Electrical</td><td className={td}>Is the motor starter or drive on the skid, or in your switch room? Which hazardous area classification applies?</td></tr>
            <tr><td className={td}>Controls</td><td className={td}>Does the package have its own PLC, or only wired junction boxes? Which signals and protocol go to the plant system?</td></tr>
            <tr><td className={td}>Structure</td><td className={td}>Who designs the foundation? Are ladders, platforms, lifting points and grating included?</td></tr>
            <tr><td className={td}>First fill and spares</td><td className={td}>Are glycol, amine, catalyst, filters, commissioning spares and two-year spares priced?</td></tr>
            <tr><td className={td}>Site work</td><td className={td}>Are installation supervision, commissioning and operator training included, and at what daily rate?</td></tr>
          </tbody>
        </table>
      </div>
      <h2 id="codes" className={h}>Which codes apply to a skid-mounted package?</h2>
      <p className={p}>Usually several, because a package contains vessels, piping, machinery, electrical equipment and controls. List the code for each part. For piping, <a className={l} href={b313} rel="noopener">ASME states that B31.3</a> includes piping that interconnects pieces or stages within a packaged equipment assembly. The vessels and rotating machines on the same skid follow their own codes. For the skid as a whole, <a className={l} href={pip} rel="noopener">PIP RESE001</a> sets minimum requirements for the mechanical design and manufacturing of skid-mounted packaged equipment. Newer editions may exist, so name the edition you want.</p>
      <p className={p}>The destination matters as much as the design code. For the European Union, the Pressure Equipment Directive <a className={l} href={pedDef} rel="noopener">defines an assembly</a> as several pieces of pressure equipment assembled by a manufacturer to form an integrated and functional whole. <a className={l} href={pedAssess} rel="noopener">Article 14</a> describes a global conformity assessment for the assemblies it covers: the individual items, their integration, and the protection against exceeding operating limits. A set of separately marked vessels is therefore not automatically a compliant package. Ask who acts as manufacturer of the whole assembly.</p>
      <h2 id="eu-machinery" className={h}>What changes for EU packages in January 2027?</h2>
      <p className={p}>The European Commission says <a className={l} href={machinery} rel="noopener">Machinery Regulation (EU) 2023/1230</a> applies from 20 January 2027 and replaces Directive 2006/42/EC. Machinery placed on the EU market before that date must comply with the Directive. A package with pumps, compressors or mixers ordered now may well be delivered after the change, so ask each bidder which text the declaration will cite.</p>
      <p className={p}>Also ask whether the unit will be delivered as complete machinery or as partly completed machinery. In the second case, the <a className={l} href={incorporation} rel="noopener">official EU summary</a> refers to a declaration of incorporation and assembly instructions. The buyer or integrator should then expect further conformity work. Confirm the legal position for your project with a qualified adviser.</p>
      <h2 id="fat" className={h}>What should be tested before the package leaves the workshop?</h2>
      <p className={p}>Agree the factory acceptance test before the order. A full process run is rarely possible in a workshop, so define what will be proven there and what must wait for site. A practical list includes:</p>
      <ul className={ul}>
        <li>dimensional check of every battery-limit connection against the approved drawing;</li>
        <li>pressure tests, weld inspection and material records for the pressure parts;</li>
        <li>loop, alarm and shutdown checks against the cause and effect chart;</li>
        <li>motor rotation and a pump or compressor run, where safe and agreed;</li>
        <li>weight, centre of gravity and lifting point verification;</li>
        <li>a signed punch list that states which items block shipment.</li>
      </ul>
      <p className={p}>For the control part, <a className={l} href={fat} rel="noopener">IEC 62381:2024</a> gives requirements and checklists for factory, site and integration tests of automation systems. Its 2024 edition added an optional factory integration test, which can be useful when the package PLC must talk to a plant control system. Set your attendance with the <Link className={l} href={postUrl(getPost("inspection-test-plans-hold-vs-witness-points")!)}>hold and witness point guide</Link>, and use the <Link className={l} href={postUrl(getPost("piping-spool-dimensional-inspection-rfq-drawings-tolerances-records")!)}>spool dimensional inspection guide</Link> for connection tolerances.</p>
      <h2 id="transport" className={h}>How does transport shape the package?</h2>
      <p className={p}>Give the largest length, width, height and weight your route and site crane can accept. Without that limit, one bidder may offer a single skid and another may offer three with field piping between them. The second needs more site welding, testing and cable work, which will not appear in its price. Ask for the number of shipping pieces, loose items and site hours. The <Link className={l} href={postUrl(getPost("export-packing-oil-gas-equipment-rfq")!)}>export packing guide</Link> covers protection and preservation.</p>
      <h2 id="checklist" className={h}>What should the RFQ package contain?</h2>
      <ul className={ul}>
        <li><strong>Process basis:</strong> feed cases, outlet guarantee, operating hours and design life.</li>
        <li><strong>Drawings:</strong> process flow diagram, preliminary P&amp;ID, plot limits and connection list.</li>
        <li><strong>Site data:</strong> ambient range, wind, seismic basis, altitude, area classification and noise limit.</li>
        <li><strong>Utilities:</strong> voltage, frequency, air, steam, water, nitrogen and fuel conditions.</li>
        <li><strong>Specifications:</strong> codes with editions, materials, corrosion allowance, coating and approved component list.</li>
        <li><strong>Documents:</strong> what is needed with the bid, for approval, and with delivery, each with a date.</li>
        <li><strong>Commercial basis:</strong> delivery point, currency, validity, warranty start and country of manufacture.</li>
      </ul>
      <h2 id="compare" className={h}>How do you compare process package quotations?</h2>
      <p className={p}>Do not compare totals first. Put every battery-limit item in one table and mark each bidder as included, excluded or unclear. Price the gaps, then add utilities, chemicals and spares over the same operating period. Check that every bidder used the same feed case and accepted the guarantee without new conditions. Record each clarification by revision, as the <Link className={l} href={postUrl(getPost("equipment-rfq-revision-control-bid-clarifications")!)}>RFQ revision control guide</Link> describes, so the order matches the final answers.</p>
      <p className={p}>Then ask who carries the process responsibility. A fabricator may build well to a supplied design but give no process guarantee. A technology owner may give the guarantee and subcontract the workshop. Either can work, provided the quotation names the responsible party.</p>
      <h2 id="enquiry" className={h}>Where can you send a process package requirement?</h2>
      <p className={p}>Use the Oillinko <Link className={l} href="/oil-and-gas/equipment/process-packages">process packages and gas treatment</Link> section, which includes <Link className={l} href="/oil-and-gas/equipment/process-packages/gas-dehydration-and-sweetening">gas dehydration and sweetening</Link>, <Link className={l} href="/oil-and-gas/equipment/process-packages/chemical-injection-skids">chemical injection skids</Link> and <Link className={l} href="/oil-and-gas/equipment/process-packages/desalting-and-electrostatic-treating-packages">desalting packages</Link>, or start from the <Link className={l} href="/">Oillinko catalogue</Link>. Attach the process data and connection list. Enquiries are reviewed and routed manually; design responsibility, manufacturing origin, conformity, availability and commercial terms are confirmed for each request.</p>
      <p className={p}>Sources were read on 28 December 2026. For the ASME and IEC standards, only the public scope pages were reviewed, not the full texts. The checklists reflect general procurement practice and do not replace your project specification.</p>
    </Prose>
    <RelatedPosts post={post}/>
    <JsonLd data={[articleJsonLd(post), breadcrumbJsonLd(post)]}/>
    <CtaBand/>
  </>;
}
