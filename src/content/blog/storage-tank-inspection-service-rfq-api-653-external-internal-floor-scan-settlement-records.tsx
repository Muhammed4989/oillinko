import Link from "next/link";
import Image from "@/components/SiteImage";
import { CtaBand } from "@/components/ui";
import { BlogPostHeader, JsonLd, Prose, RelatedPosts, articleJsonLd, breadcrumbJsonLd } from "@/components/BlogChrome";
import { getPost, postUrl } from "@/lib/blog";

const post = getPost("storage-tank-inspection-service-rfq-api-653-external-internal-floor-scan-settlement-records")!;
const p = "mt-4 text-sm leading-relaxed text-muted sm:text-base";
const h = "mt-12 text-xl font-bold";
const l = "text-accent underline underline-offset-4";
const th = "border border-line px-3 py-2 text-left font-semibold";
const td = "border border-line px-3 py-2 align-top";
const ul = "mt-4 list-disc space-y-2 pl-6 text-sm leading-relaxed text-muted sm:text-base";
const fact = "https://www.epa.gov/sites/default/files/2014-05/documents/bulk_storage_container_integrity-testing-factsheet.pdf";
const ch7 = "https://www.epa.gov/sites/default/files/2014-04/documents/7_inspectionsevaluation_testing_2014.pdf";
const hse = "https://www.hse.gov.uk/comah/sragtech/techmeasndt.htm";
const icp = "https://www.api.org/products-and-services/individual-certification-programs/certifications/api653";
const edition = "https://apidam.widen.net/content/sjndocjvcn/pdf/";
const bok = "https://www.api.org/-/media/Files/Certification/ICP/ICP-Certification-Programs/653/653_BOK_Nov%202022-Nov%202023_final_20230608.pdf";

export default function Article() {
  return <>
    <BlogPostHeader post={post}/>
    <Prose post={post}>
      <p className={p}>A storage tank inspection RFQ should say whether you need an external inspection with the tank in service, an internal inspection with the tank emptied and cleaned, or both. Then give the tank data and past thickness records, name the inspection standard, list the methods and coverage for the floor, shell, roof and settlement, and state who prepares the tank. Ask for a report that gives corrosion rates, repair recommendations and the next inspection date, with the calculations behind them.</p>
      <p className={p}>This guide is for buyers and maintenance teams hiring inspectors for aboveground, flat-bottomed steel tanks at atmospheric pressure. It is not an inspection or tank entry procedure. The tank owner and the authorized inspector decide the final scope, intervals and fitness for service.</p>
      <figure className="mt-8">
        <Image src={post.image} width={1200} height={675} sizes="(max-width: 768px) 100vw, 768px" className="h-auto w-full rounded-xl border border-line" alt="Diagram showing six parts of a storage tank inspection RFQ: tank data, inspection type, methods, tank preparation, inspector, and report."/>
        <figcaption className="mt-3 text-sm text-muted">Six items to settle before tank inspection quotations can be compared.</figcaption>
      </figure>
      <h2 id="type" className={h}>Do you need an external or an internal tank inspection?</h2>
      <p className={p}>They answer different questions. The US Environmental Protection Agency (EPA) describes both in its <a className={l} href={fact} rel="noopener">bulk storage container inspection fact sheet</a>:</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Item</th><th className={th}>External inspection</th><th className={th}>Internal inspection</th></tr></thead>
          <tbody>
            <tr><td className={td}>Tank condition</td><td className={td}>In service</td><td className={td}>Out of service, cleaned and ready for entry</td></tr>
            <tr><td className={td}>Main work</td><td className={td}>Visual inspection and ultrasonic thickness (UT) readings on the shell</td><td className={td}>Condition of the floor, walls and structure; should also include the shell, roof, nozzles and fittings</td></tr>
            <tr><td className={td}>Typical methods</td><td className={td}>Visual, UT</td><td className={td}>Floor scanning, UT, vacuum box testing of floor welds, settlement measurement</td></tr>
            <tr><td className={td}>What it cannot tell you</td><td className={td}>The condition of most of the floor</td><td className={td}>Anything about areas left dirty, lined over or blocked, unless the report says how they were checked</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>The last row is our own reading, not EPA text. Two other services are often confused with these. Routine walk-round checks can usually be done by trained site staff. Tank calibration measures capacity for stock accounting, so it does not show corrosion. If you want calibration during the same shutdown, price it as a separate line.</p>
      <h2 id="standard" className={h}>Which standard should the RFQ name?</h2>
      <p className={p}>For field-erected steel tanks, the usual choice is API Standard 653, <em>Tank Inspection, Repair, Alteration, and Reconstruction</em>. It covers tanks built to API 650 and the older API 12C after they enter service. API&apos;s own <a className={l} href={edition} rel="noopener">publications sheet for its 2027 inspector exams</a> lists the 5th edition of November 2014 with four addenda, the latest dated July 2025. Write the edition and addenda in the RFQ, because a quotation that only says &quot;API 653&quot; could follow an older text.</p>
      <p className={p}>For smaller, shop-built tanks, the EPA fact sheet points to STI SP001 as another common standard. Other countries and owners may require a different document. Give the local rule first, then the technical standard. If you are buying a new tank instead, use the <Link className={l} href={postUrl(getPost("api-650-storage-tank-rfq-data-sheet-design-basis-foundation-records")!)}>API 650 storage tank RFQ guide</Link>.</p>
      <h2 id="data" className={h}>What tank data do inspection bidders need?</h2>
      <ul className={ul}>
        <li>tank number, location, year built, original standard and nameplate photograph;</li>
        <li>diameter, height, normal and maximum fill level, and number of shell courses;</li>
        <li>original plate thickness for each shell course, the floor and the edge plates under the shell (annular plates, if fitted);</li>
        <li>roof type: fixed, external floating or internal floating, with seal type;</li>
        <li>stored product, density, temperature, and any water or sludge at the bottom;</li>
        <li>floor lining type and thickness, external coating, insulation and heating coils;</li>
        <li>foundation type, leak detection, liner and cathodic protection;</li>
        <li>earlier inspection reports with thickness locations, repairs, and any change of product;</li>
        <li>manway sizes, access limits and hazardous-area classification.</li>
      </ul>
      <p className={p}>If you have no old readings, say so. EPA guidance explains that a tank without a baseline may need two rounds of data: one to record the current thickness, and a later one to establish the corrosion rate. Bidders should then offer this inspection as a baseline, not promise a long interval from a single visit.</p>
      <h2 id="floor" className={h}>How should you specify floor scanning?</h2>
      <p className={p}>Magnetic flux leakage (MFL) scanning is common on tank floors because it is fast and responds to metal loss on both sides of the plate. It also has limits that belong in the RFQ. The UK Health and Safety Executive&apos;s <a className={l} href={hse} rel="noopener">technical note on non-destructive testing</a> says MFL:</p>
      <ul className={ul}>
        <li>is a qualitative technique that cannot accurately measure the remaining thickness;</li>
        <li>cannot tell top-side loss from underside loss;</li>
        <li>cannot reach 100% of the floor next to side walls and vertical obstructions;</li>
        <li>is affected by rough or corroded surfaces, distortion and debris;</li>
        <li>works only up to a limited plate thickness.</li>
      </ul>
      <p className={p}>So &quot;100% MFL floor scan&quot; is not a complete scope. Ask for these points in writing:</p>
      <ul className={ul}>
        <li>the scanner type and its stated limits for your plate and lining thickness;</li>
        <li>the reference plate used for set-up, and how often it is checked;</li>
        <li>the signal level that triggers a UT follow-up, and who does it;</li>
        <li>the method for the strip beside the shell, corners, sumps, and areas under supports and coils;</li>
        <li>a floor map showing scanned, unscanned and hand-checked areas;</li>
        <li>how floor welds are tested, because plate scanning is not a weld test.</li>
      </ul>
      <p className={p}>The strip beside the shell deserves its own price line. It carries load from the shell, and the scanner cannot fully reach it. Our <Link className={l} href={postUrl(getPost("ultrasonic-thickness-measurement-reports-rfq-guide")!)}>ultrasonic thickness report guide</Link> explains how to number and repeat the follow-up readings.</p>
      <h2 id="shell" className={h}>What should the shell, roof and settlement scope include?</h2>
      <ul className={ul}>
        <li><strong>Shell:</strong> number of UT readings for each course, their height and position, and access by ladder, rope, scaffold or crawler. Include the lowest course and any past product level lines.</li>
        <li><strong>Roof:</strong> plate thickness, supports, vents, drains, and seals and pontoons on floating roofs.</li>
        <li><strong>Nozzles and fittings:</strong> everything up to the first flange or joint. API 653 stops there, so connected piping needs its own scope.</li>
        <li><strong>Settlement:</strong> number of survey points, a fixed benchmark, and whether the floor is surveyed as well as the shell edge. API 653 treats settlement in Annex B.</li>
        <li><strong>Foundation and bund:</strong> cracks, washout, drainage, earthing and holding-down bolts.</li>
      </ul>
      <h2 id="interval" className={h}>How is the next inspection date worked out?</h2>
      <p className={p}>It depends mainly on corrosion rate. <a className={l} href={bok} rel="noopener">API&apos;s published body of knowledge for tank inspectors</a> gives two formulas. Corrosion rate is the previous thickness minus the current thickness, divided by the years between them. Remaining life is the current thickness minus the minimum allowed, divided by the corrosion rate.</p>
      <p className={p}>Take an illustrative shell course. It measured 10.0 mm six years ago and 9.4 mm today, so it lost 0.1 mm a year. If the calculated minimum is 7.4 mm, the remaining life is 20 years. That is not the next inspection date. The standard sets shorter intervals and upper limits. <a className={l} href={ch7} rel="noopener">EPA guidance from 2013</a>, based on the 4th edition, summarizes the limits as follows:</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Inspection</th><th className={th}>Upper limit in the EPA summary</th></tr></thead>
          <tbody>
            <tr><td className={td}>External visual by an authorized inspector</td><td className={td}>5 years, or less if the corrosion rate requires it</td></tr>
            <tr><td className={td}>Shell UT, corrosion rate known</td><td className={td}>15 years, or less if the corrosion rate requires it</td></tr>
            <tr><td className={td}>Shell UT, corrosion rate not known</td><td className={td}>5 years</td></tr>
            <tr><td className={td}>First internal after entering service</td><td className={td}>10 years, or longer with certain tank safeguards</td></tr>
            <tr><td className={td}>Later internal, based on corrosion rate</td><td className={td}>20 years, or 30 years with a release prevention barrier</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>These are ceilings from an older edition, not targets. Risk-based inspection may give a different internal interval. Ask the bidder to show which clause of the current edition supports each date.</p>
      <h2 id="preparation" className={h}>Who prepares the tank?</h2>
      <p className={p}>Many price disputes start here. Assign each task to the owner, the inspector or another contractor:</p>
      <ul className={ul}>
        <li>emptying, isolation, gas freeing, atmosphere tests, entry permits and rescue cover;</li>
        <li>cleaning and waste removal, covered in the <Link className={l} href={postUrl(getPost("tank-cleaning-service-rfq-scope-waste-handover")!)}>tank cleaning service guide</Link>;</li>
        <li>the surface finish needed for scanning, and removal and repair of lining at test points;</li>
        <li>scaffold, lighting, ventilation, power and lifting;</li>
        <li>opening and closing manways, with new gaskets;</li>
        <li>waiting time if the tank is not clean enough on arrival.</li>
      </ul>
      <p className={p}>State the cleanliness standard for scanning in the cleaning contract too. A tank can be safe to enter and still be too dirty to scan.</p>
      <h2 id="inspector" className={h}>What inspector qualifications should you check?</h2>
      <p className={p}>Ask for the named person who will sign the report, not only the company certificate. <a className={l} href={icp} rel="noopener">API states</a> that its 653 tank inspector certification is valid for a three-year term. Check that the certificate is current for the planned dates. The technicians running MFL, UT and weld tests need separate qualifications for those methods. The <Link className={l} href={postUrl(getPost("third-party-inspector-credential-verification-rfq-scope")!)}>inspector credential guide</Link> explains how to verify them. Ask too whether the inspection company would also bid for the repairs, so that you can manage a conflict of interest.</p>
      <h2 id="report" className={h}>What should the tank inspection report contain?</h2>
      <ul className={ul}>
        <li>tank data, dates, standard and edition, and the signature and certificate number of the inspector;</li>
        <li>thickness tables with location drawings, previous values and corrosion rates;</li>
        <li>minimum thickness calculations, with fill height, density and joint efficiency used;</li>
        <li>floor map, UT follow-up results and a list of areas not inspected;</li>
        <li>settlement survey and evaluation;</li>
        <li>photographs and equipment calibration records;</li>
        <li>repairs split into required before return to service, and advised later;</li>
        <li>next external, UT and internal inspection dates, with the basis for each;</li>
        <li>raw scan and thickness data in a format you can reuse.</li>
      </ul>
      <p className={p}>Ask for a same-day list of urgent findings while the tank is open, and agree how many days the full report will take. Keep it for the life of the tank. EPA recommends this, even though its own rule requires only three years. The next inspector will need today&apos;s readings to calculate a rate.</p>
      <h2 id="compare" className={h}>How do you compare tank inspection quotations?</h2>
      <p className={p}>Put each offer against the same lines: standard and edition, inspection type, floor coverage and limits, edge-strip method, number of UT points, weld tests, settlement points, access, named inspector, days on site, report time, standby rate and exclusions. Then ask one question: &quot;Which parts of this tank will you not inspect?&quot; A clear answer is more useful than a claim of full coverage. Where a low price comes from fewer readings, ask for the price at equal coverage.</p>
      <p className={p}>Agree unit rates in advance for extra UT, extra weld testing and a return visit after repairs. Repairs themselves should be a separate order, based on the findings.</p>
      <h2 id="enquiry" className={h}>Where can you send a tank inspection enquiry?</h2>
      <p className={p}>See the <Link className={l} href="/oil-and-gas/services/tank-inspection-and-calibration-services">tank inspection and calibration services</Link> page, or the <Link className={l} href="/oil-and-gas/services/shutdown-tank-maintenance">shutdown and tank maintenance services</Link> page if the work is part of a wider outage. You can also send the tank data and last report through the <Link className={l} href="/rfq">request for quotation page</Link>. Enquiries are reviewed and routed manually. Oillinko does not inspect or certify tanks, and each contractor&apos;s scope, qualifications and availability must be verified for the job.</p>
      <p className={p}>Sources were read on 2 January 2027. We did not read the full text of API 653 and rely on API and EPA publications that describe it. The EPA documents date from 2013 and apply to oil storage under US rules, so confirm intervals in the current edition and in your local law. Checklists without a source link are general procurement practice.</p>
    </Prose>
    <RelatedPosts post={post}/>
    <JsonLd data={[articleJsonLd(post), breadcrumbJsonLd(post)]}/>
    <CtaBand/>
  </>;
}
