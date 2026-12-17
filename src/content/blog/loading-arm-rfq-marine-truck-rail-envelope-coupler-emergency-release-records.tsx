import Link from "next/link";
import Image from "@/components/SiteImage";
import { CtaBand } from "@/components/ui";
import { BlogPostHeader, JsonLd, Prose, RelatedPosts, articleJsonLd, breadcrumbJsonLd } from "@/components/BlogChrome";
import { getPost, postUrl } from "@/lib/blog";

const post = getPost("loading-arm-rfq-marine-truck-rail-envelope-coupler-emergency-release-records")!;
const p = "mt-4 text-sm leading-relaxed text-muted sm:text-base";
const h = "mt-12 text-xl font-bold";
const l = "text-accent underline underline-offset-4";
const th = "border border-line px-3 py-2 text-left font-semibold";
const td = "border border-line px-3 py-2 align-top";

export default function Article() {
  return <>
    <BlogPostHeader post={post}/>
    <Prose post={post}>
      <p className={p}>A loading arm RFQ should state what the arm connects to (ship, road tanker or rail car), the product with its flow rate, pressure and temperature, the full range of positions the arm must reach while connected, the coupler at the free end, any emergency release and shutdown functions, the electrical bonding or insulation required, and the code, tests and records you expect. &quot;Loading arm, 8 inch, carbon steel&quot; leaves the working envelope and the safety functions open, and those two items can change the design more than the pipe size does.</p>
      <p className={p}>This guide is for terminal, project and procurement teams preparing an enquiry or comparing quotations for marine, truck or rail arms. It does not set the envelope, the release logic or the static protection for a given berth or rack. Those belong to the responsible engineer and the rules that apply at the site.</p>
      <figure className="mt-8">
        <Image src={post.image} width={1200} height={675} sizes="(max-width: 768px) 100vw, 768px" className="h-auto w-full rounded-xl border border-line" alt="Diagram showing six parts of a loading arm RFQ: duty and vehicle, product data, working envelope, coupler, release and bonding, and tests and records."/>
        <figcaption className="mt-3 text-sm text-muted">Six parts of a loading arm enquiry that let bidders quote the same duty.</figcaption>
      </figure>
      <h2 id="type" className={h}>Is it a marine arm or a truck and rail arm?</h2>
      <p className={p}>Say this first. Both are jointed pipes with swivels, but the inputs, the governing documents and the hazards differ.</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Item</th><th className={th}>Marine arm</th><th className={th}>Truck or rail arm</th></tr></thead>
          <tbody>
            <tr><td className={td}>What moves</td><td className={td}>The vessel: tide, draught change, drift and surge along the berth</td><td className={td}>The parking position, plus small movement as the vehicle settles under load</td></tr>
            <tr><td className={td}>Geometry to supply</td><td className={td}>Range of vessel sizes, manifold height and spacing, jetty level, water levels</td><td className={td}>Vehicle types, hatch or bottom-connection positions, platform height, number of bays</td></tr>
            <tr><td className={td}>Free-end connection</td><td className={td}>Flange or quick connect/disconnect coupler (QCDC) to the ship manifold</td><td className={td}>Bottom-loading coupler, flange, or a drop tube for top loading</td></tr>
            <tr><td className={td}>Release on excess movement</td><td className={td}>Often an emergency release system (ERS)</td><td className={td}>Breakaway device or drive-away interlock where the site requires one</td></tr>
            <tr><td className={td}>Document to consider</td><td className={td}>OCIMF marine loading arm specification; ISO 16904 for LNG</td><td className={td}>API RP 1004 for bottom loading of MC-306 and DOT-406 tank vehicles</td></tr>
          </tbody>
        </table>
      </div>
      <h2 id="standards" className={h}>Which standards and rules should the RFQ name?</h2>
      <p className={p}>For marine arms, the <a className={l} href="https://www.ocimf.org/publications/books/design-and-construction-specification-for-marine-loading-arms" rel="noopener">OCIMF Design and Construction Specification for Marine Loading Arms</a>, fourth edition (2019), is written for owners and vendors. Its publisher also offers a free spreadsheet of tables that the owner completes, in order, to tell the vendor what is needed. Attaching those completed tables is a practical way to give every bidder the same input. For LNG, <a className={l} href="https://cdn.standards.iteh.ai/samples/57892/cd3f017b06784dd89c49e12c467f4db9/ISO-16904-2016.pdf" rel="noopener">ISO 16904:2016</a> covers the design, minimum safety requirements, inspection and testing of marine transfer arms at conventional onshore terminals. Its contents list includes design data sheets and a documentation annex, both useful for an enquiry. Check whether a newer edition exists before you issue the RFQ.</p>
      <p className={p}>Local law comes on top. As one example, US Coast Guard rule <a className={l} href="https://www.ecfr.gov/current/title-33/section-154.510" rel="noopener">33 CFR 154.510</a> requires mechanical loading arms that transfer oil or hazardous material and entered service after 30 June 1973 to meet the design, fabrication, material, inspection and testing requirements of ANSI B31.3. The manufacturer&apos;s certification must be marked on the arm, or kept at the facility with the arm marked to identify it. If your terminal is elsewhere, name your own regulation and piping code instead.</p>
      <h2 id="product" className={h}>What product and flow data does the bidder need?</h2>
      <p className={p}>List every product the arm will carry, with density, viscosity, vapour pressure, solids or wax content, and whether it is sour, corrosive or toxic. Then give the normal and maximum flow rates, design pressure, surge pressure from the project study, minimum and maximum temperature, and allowable pressure drop. Say whether flow is loading, unloading or both. If one arm handles several products, state how it is cleared between them. These inputs decide the bore, the swivel seals and the wetted materials; for sour duty see the <Link className={l} href={postUrl(getPost("nace-mr0175-iso-15156-sour-service-buyers-guide")!)}>NACE MR0175 / ISO 15156 guide</Link>.</p>
      <p className={p}>State whether a vapour return line is part of the supply. A separate vapour arm and a vapour line carried on the liquid arm are different scopes, and a quotation that omits vapour return can look cheaper for that reason alone.</p>
      <h2 id="envelope" className={h}>How do you describe the working envelope?</h2>
      <p className={p}>The envelope is the space the connected end must be able to reach without overloading the arm or the manifold. Provide a dimensioned plan and elevation, not just a reach figure. For a marine arm show the smallest and largest vessels, loaded and light manifold heights, highest and lowest water levels, manifold setback and spacing, and the fore-and-aft and outward movement to allow for. For a truck arm show the bay, the range of connection positions and any canopy, column or handrail in the way.</p>
      <p className={p}>Also show the stowed position, the clearance to neighbouring arms when several are connected at once, and wind, ice and seismic data. Ask each bidder to return the same drawing with its arm drawn at the limits, and to state the load it places on the ship manifold or vehicle connection and on the foundation. Those loads go to your civil and marine engineers, so request them with the bid.</p>
      <h2 id="coupler" className={h}>Which coupler and end connection are needed?</h2>
      <p className={p}>Give the mating flange standard, size, class and facing (see the <Link className={l} href={postUrl(getPost("asme-b16-5-flange-pressure-classes")!)}>ASME B16.5 flange guide</Link>), and say whether the joint is bolted or made with a manual or hydraulic QCDC. If vessels with different manifold sizes will call, list the adapters and spool pieces and who supplies them. For road tankers, API RP 1004 describes the 4-inch adapters used for bottom loading of MC-306 and DOT-406 vehicles. Other countries and other fleets may use different connections, so confirm the interface from the vehicles that will really use the bay.</p>
      <h2 id="release" className={h}>What release and shutdown functions should be stated?</h2>
      <p className={p}>Keep three functions apart, because quotations often blur them:</p>
      <ul className="mt-4 list-disc space-y-2 pl-6 text-sm leading-relaxed text-muted sm:text-base">
        <li><strong>Position monitoring</strong> warns that the arm is nearing the edge of its envelope.</li>
        <li><strong>Emergency shutdown</strong> stops the flow.</li>
        <li><strong>Emergency release</strong> separates the arm from the vessel, normally with a valve closing on each side of the break.</li>
      </ul>
      <p className={p}>ISO 16904 treats position alarms, a two-stage alarm and shutdown system, and the ERS as separate topics. For each function, state whether it is required, what triggers it, what it signals to the terminal system, what happens on loss of power, and who supplies valves, hydraulics, panel and cabling. Give the closing time your surge study allows. A legal limit may also apply: <a className={l} href="https://www.ecfr.gov/current/title-33/section-154.550" rel="noopener">33 CFR 154.550</a>, for example, calls for flow to stop within 30 seconds at facilities that first transferred oil after 1 November 1980, and within 60 seconds at older ones. If a function carries an integrity level, use the <Link className={l} href={postUrl(getPost("sil-rated-instruments-valves-rfq-safety-manual-certificate-proof-test-records")!)}>SIL-rated instruments and valves guide</Link>.</p>
      <p className={p}>Draining matters too. The same US rules require a means of draining or closing the arm before it is disconnected (154.510), and set the capacity of <a className={l} href="https://www.ecfr.gov/current/title-33/section-154.530" rel="noopener">spill containment at the arm area</a> by arm size. Ask how much liquid stays in the offered arm and how it is removed.</p>
      <h2 id="static" className={h}>Bonding or insulation: which one applies?</h2>
      <p className={p}>They are opposite measures, so &quot;earthed arm&quot; is not a specification. At a ship berth the concern includes stray current between ship and shore. For vapour connections, <a className={l} href="https://www.ecfr.gov/current/title-33/section-154.2101" rel="noopener">33 CFR 154.2101</a> requires an insulating flange or one length of non-conducting hose so that vessel and facility are electrically separated, and says it must not be bypassed. At a truck rack the concern is static charge. The US workplace rule <a className={l} href="https://www.ecfr.gov/current/title-29/section-1910.106" rel="noopener">29 CFR 1910.106</a> calls for a bond wire when certain flammable liquids are loaded through open domes, with stated exceptions that include closed top or bottom connections. State what your engineer requires, the resistance limits to be tested, and the hazardous-area classification for motors, switches and sensors.</p>
      <h2 id="records" className={h}>Which tests and records should be requested?</h2>
      <ul className="mt-4 list-disc space-y-2 pl-6 text-sm leading-relaxed text-muted sm:text-base">
        <li>General arrangement, envelope drawing, and table of manifold and foundation loads.</li>
        <li>Stress calculation, with the code edition and load cases used.</li>
        <li>Swivel, ERS and QCDC type-test reports for the offered size and temperature.</li>
        <li>Pressure test report for the finished arm, with medium, pressure and duration; the <Link className={l} href={postUrl(getPost("hydrostatic-test-reports-boundary-acceptance-traceability")!)}>hydrostatic test report guide</Link> lists what to check.</li>
        <li>Factory test of balance, movement through the envelope, alarms and release, with your witness points marked.</li>
        <li>Welding and NDT records, and material certificates to the <Link className={l} href={postUrl(getPost("en-10204-material-certificates-explained")!)}>EN 10204</Link> type in your specification.</li>
        <li>Insulating flange or electrical continuity test results.</li>
        <li>Manual, lubrication and seal-change instructions, spare seals, and site acceptance procedure.</li>
      </ul>
      <p className={p}>Think about later inspections as well. Under <a className={l} href="https://www.ecfr.gov/current/title-33/section-156.170" rel="noopener">33 CFR 156.170</a>, loading arms at the facilities it covers must not leak under static liquid pressure of at least 1.5 times the maximum allowable working pressure, and facility tests are annual. Ask for test connections and blanks that make such a check possible.</p>
      <h2 id="hose" className={h}>Would a hose do the job instead?</h2>
      <p className={p}>Sometimes. A hose suits occasional transfers, varied connection points or a small budget; an arm suits frequent use at a fixed berth or bay where handling effort and drainage matter. If both are open, ask for both as separate priced options with the same duty data. The <Link className={l} href={postUrl(getPost("industrial-hose-assembly-rfq-service-ends-traceability")!)}>industrial hose assembly guide</Link> covers the hose side.</p>
      <h2 id="comparing" className={h}>How should you compare loading arm quotations?</h2>
      <p className={p}>Put each offer in one table: standard and edition, bore, envelope limits, pressure drop at your flow, wetted and seal materials, manifold load, coupler type, ERS and shutdown scope, vapour line, controls and cabling, drainage, tests witnessed, spares, installation help, delivery and validity. Check exclusions first; foundations, hydraulic units, adapters and commissioning are common gaps. If you are replacing an arm, send the nameplate, original drawing, riser flange details and a record of which vessels or vehicles have changed since it was installed. Send answers to every bidder together, as described in the <Link className={l} href={postUrl(getPost("equipment-rfq-revision-control-bid-clarifications")!)}>RFQ revision control guide</Link>.</p>
      <p className={p}>To send an enquiry, see the Oillinko <Link className={l} href="/oil-and-gas/equipment/terminal-loading-metering/loading-arms-and-transfer-couplings">loading arms and transfer couplings</Link> section, or start from the <Link className={l} href="/">Oillinko catalogue</Link>. Enquiries are reviewed and routed manually; suitability, availability, manufacturing origin, conformity and commercial terms are confirmed for each request. This guide does not show that Oillinko or any listed company supplies a particular arm. Regulation text and standard listings were checked on 17 December 2026; confirm every requirement against the edition you apply and your site&apos;s rules.</p>
    </Prose>
    <RelatedPosts post={post}/>
    <JsonLd data={[articleJsonLd(post), breadcrumbJsonLd(post)]}/>
    <CtaBand/>
  </>;
}
