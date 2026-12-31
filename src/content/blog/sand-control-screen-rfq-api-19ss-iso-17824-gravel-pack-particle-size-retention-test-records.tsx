import Link from "next/link";
import Image from "@/components/SiteImage";
import { CtaBand } from "@/components/ui";
import { BlogPostHeader, JsonLd, Prose, RelatedPosts, articleJsonLd, breadcrumbJsonLd } from "@/components/BlogChrome";
import { getPost, postUrl } from "@/lib/blog";

const post = getPost("sand-control-screen-rfq-api-19ss-iso-17824-gravel-pack-particle-size-retention-test-records")!;
const p = "mt-4 text-sm leading-relaxed text-muted sm:text-base";
const h = "mt-12 text-xl font-bold";
const l = "text-accent underline underline-offset-4";
const th = "border border-line px-3 py-2 text-left font-semibold";
const td = "border border-line px-3 py-2 align-top";
const ul = "mt-4 list-disc space-y-2 pl-6 text-sm leading-relaxed text-muted sm:text-base";
const api = "https://online.standard.no/en/apiiso-spec-19ss";
const iso = "https://www.din.de/de/mitwirken/normenausschuesse/noeg/veroeffentlichungen/wdc-beuth:din21:216542622/toc-2236328/download";
const gravel = "https://www.din.de/de/mitwirken/normenausschuesse/noeg/veroeffentlichungen/wdc-beuth:din21:123986096/toc-1562857/download";
const review = "https://link.springer.com/article/10.1007/s13202-024-01803-w";
const ogj = "https://ogj.com/home/article/17225922/sand-gravel-properties-key-to-optimum-designs";
const ogjPack = "https://www.ogj.com/home/article/17226140/effective-gravel-packing-considers-longterm-production";

export default function Article() {
  return <>
    <BlogPostHeader post={post}/>
    <Prose post={post}>
      <p className={p}>A sand control screen RFQ should state the screen type, the opening size and who chose it, the formation particle size data, the base pipe and its connections, the well conditions, and the validation and quality grades required under API Spec 19SS or ISO 17824. Ask for sand retention testing as a separate item. The screen standard does not cover it, so a compliant screen can still have the wrong opening for your sand.</p>
      <p className={p}>This guide is for procurement and completion teams buying downhole screens, gravel pack tools and gravel. It does not select an opening size or a completion method. That decision belongs to the completion engineer responsible for the well.</p>
      <figure className="mt-8">
        <Image src={post.image} width={1200} height={675} sizes="(max-width: 768px) 100vw, 768px" className="h-auto w-full rounded-xl border border-line" alt="Diagram showing six parts of a sand control screen RFQ: sand data, screen type, opening, base pipe, grades, and records."/>
        <figcaption className="mt-3 text-sm text-muted">Six items to settle before screen quotations can be compared.</figcaption>
      </figure>
      <h2 id="types" className={h}>Which sand control equipment are you asking for?</h2>
      <p className={p}>&quot;Sand control tools&quot; can mean several different purchases. Name the one you need, because the governing document changes with it.</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Item</th><th className={th}>What it is</th><th className={th}>Covered by API 19SS / ISO 17824?</th></tr></thead>
          <tbody>
            <tr><td className={td}>Wire-wrap screen</td><td className={td}>Shaped wire wound around ribs over a perforated base pipe. The gap between wires is the slot</td><td className={td}>Yes</td></tr>
            <tr><td className={td}>Metal-mesh screen, often sold as premium</td><td className={td}>Layers of woven metal mesh with support and drainage layers</td><td className={td}>Yes</td></tr>
            <tr><td className={td}>Pre-pack screen</td><td className={td}>Screen with a layer of gravel built in at the factory</td><td className={td}>Yes</td></tr>
            <tr><td className={td}>Slotted liner</td><td className={td}>Pipe with slots cut through the wall</td><td className={td}>No</td></tr>
            <tr><td className={td}>Expandable or compliant screen</td><td className={td}>Screen that is enlarged or conforms to the hole after it is run</td><td className={td}>No</td></tr>
            <tr><td className={td}>Shunt tubes, inflow control devices, centralizers, sensors</td><td className={td}>Parts added to or built into the screen joint</td><td className={td}>No, even where they form part of the joint</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>The last column follows the <a className={l} href={api} rel="noopener">published scope of API Spec 19SS</a>. For every &quot;No&quot; line, write your own technical requirement or name another document. Do not accept &quot;API 19SS&quot; as the answer.</p>
      <h2 id="standard" className={h}>What does API 19SS leave out?</h2>
      <p className={p}>API Spec 19SS is the modified US adoption of ISO 17824:2009. The first edition dates from July 2018, with an erratum in November 2018, and catalogue records show it as reaffirmed in 2025. It covers design, design validation, manufacturing, quality, storage and transport. Two exclusions matter most to a buyer:</p>
      <ul className={ul}>
        <li><strong>Sand retention efficiency.</strong> The standard does not analyse whether the opening will hold back your sand.</li>
        <li><strong>Base pipe end connections.</strong> The thread needs its own specification, gauge requirement and inspection record.</li>
      </ul>
      <p className={p}>The <a className={l} href={iso} rel="noopener">ISO 17824 contents list</a> shows separate clauses for design validation grades and quality grades, and annexes for collapse and burst pressure tests. An RFQ that names only the standard leaves those grades open. State both grades, or ask each bidder to state the grade it is offering and price any upgrade. Annex letters differ between the API and ISO versions, so quote annex titles as well as letters.</p>
      <h2 id="sand-data" className={h}>What formation sand data should the RFQ include?</h2>
      <p className={p}>Send the particle size distribution, not one number. Two sands can share the same median size and still behave differently because one is well sorted and the other carries many fines. Include:</p>
      <ul className={ul}>
        <li>the full distribution curve for each sample, with D10, D40, D50, D90 and the fines fraction, and the size limit used to define fines;</li>
        <li>the method, sieve or laser, because results from the two should not be mixed without comment;</li>
        <li>sample type and depth: whole core, sidewall core, cuttings or bailed sand;</li>
        <li>how many samples represent the interval and which zones have none.</li>
      </ul>
      <p className={p}>Define the percentile convention too. In sand control work, D10 commonly means the size that 10% of the sample is coarser than. Many laboratory reports use the opposite convention. A one-line note prevents a serious sizing error.</p>
      <p className={p}>A <a className={l} href={review} rel="noopener">2024 open-access review of sand retention testing</a> warns against testing only the best or the worst sands. Samples should represent the full range found in the target completion.</p>
      <h2 id="opening" className={h}>How should the screen opening be stated?</h2>
      <p className={p}>Wire-wrap slots are usually given in gauge, where 1 gauge is 0.001 inch. A 12-gauge slot is therefore 0.012 inch, or about 305 micrometres. Mesh screens are usually rated in micrometres, and the rating depends on the test method behind it. Ask for:</p>
      <ul className={ul}>
        <li>nominal opening with plus and minus tolerance, in inches and micrometres;</li>
        <li>for wire-wrap, the wire width and profile, and the slot inspection plan;</li>
        <li>for mesh, the weave, number of layers and the method used to establish the rating;</li>
        <li>open area, with the calculation.</li>
      </ul>
      <p className={p}>Open area for wire-wrap is slot width divided by slot width plus wire width. A 0.3 mm slot with 2.3 mm wire gives 0.3 / 2.6, or about 11.5%. Using thinner wire raises that figure, but it can change strength and erosion resistance. Compare open area only between offers with the same slot and similar wire.</p>
      <h2 id="retention-test" className={h}>When should you ask for a sand retention test?</h2>
      <p className={p}>Ask when the sand is fine or poorly sorted, when the interval varies, or when a failed screen would be costly to replace. The review describes two main laboratory methods. In a slurry test, sand in suspension builds up on a screen coupon. In a sand pack test, fluid flows through sand already resting against it. Results depend on the test conditions, and the authors note that procedures are not standardized between laboratories.</p>
      <p className={p}>So do not compare a retention figure from one bidder with a figure from another. Either commission one laboratory to test every candidate, or fix the method, sand, fluid, flow rate, number of repeats and pass limits in the RFQ. Report sand passed, pressure build-up and retained permeability together. A very small opening can score well on retention and still plug.</p>
      <h2 id="gravel-pack" className={h}>What changes for a gravel pack?</h2>
      <p className={p}>In a gravel pack, sized gravel in the annulus holds back the formation sand, and the screen holds back the gravel. The gravel is sized from the sand, and the slot from the gravel. A widely used starting point, the Saucier rule, puts the median gravel size at <a className={l} href={ogj} rel="noopener">five to six times the median formation sand size</a>. For sand with a D50 of 150 micrometres, that means about 750 to 900 micrometres. The same source calls the rule too general for some sands because it ignores sorting, well configuration and operating conditions. Treat it as a check on an offer, not as a design.</p>
      <p className={p}>Split the enquiry into lines so that nothing falls between suppliers:</p>
      <ul className={ul}>
        <li>screens, blank pipe, and the overlap length above and below the interval;</li>
        <li>gravel pack packer, crossover tool, wash pipe and sump packer, marked as purchase or rental;</li>
        <li>gravel by size and quantity, with excess. The <a className={l} href={gravel} rel="noopener">ISO 13503-2 contents</a> list sieve analysis, sphericity and roundness, acid solubility, turbidity and crush resistance tests;</li>
        <li>carrier fluid, pumping equipment, filtration and field crew;</li>
        <li>filter cake removal and clean-up, with fluid compatibility evidence.</li>
      </ul>
      <p className={p}>For long horizontal sections, ask the bidder to explain the placement plan. Published guidance describes <a className={l} href={ogjPack} rel="noopener">hydraulic limits on gravel placement in long laterals</a>, although that article dates from 1998 and tools have changed since. Field work belongs in a service scope, as described in the <Link className={l} href={postUrl(getPost("well-intervention-services-rfq-wireline-slickline-coiled-tubing-scope")!)}>well intervention services RFQ guide</Link>.</p>
      <h2 id="base-pipe" className={h}>What should you specify for base pipe and materials?</h2>
      <p className={p}>Give the outside diameter, weight, grade, connection, joint length and perforation pattern of the base pipe. Perforations reduce strength, so ask for ratings of the finished joint, not the plain pipe. Request collapse, burst, tensile and torque limits, the maximum outside diameter over the screen, and the smallest hole size and highest bend the joint can pass. The <Link className={l} href={postUrl(getPost("api-5ct-casing-tubing-rfq-grade-psl-connection-length-records")!)}>API 5CT casing and tubing guide</Link> covers grade and connection details.</p>
      <p className={p}>State H2S, CO2, chlorides, temperature, produced water chemistry and any planned acid treatment. The base pipe, wire or mesh, and welds may be different alloys, so request a material list for each. For sour wells, use the <Link className={l} href={postUrl(getPost("nace-mr0175-iso-15156-sour-service-buyers-guide")!)}>NACE MR0175 / ISO 15156 guide</Link>.</p>
      <h2 id="artificial-lift" className={h}>Does artificial lift change the sand control enquiry?</h2>
      <p className={p}>Yes. Sand can erode downhole equipment, and a lifted well may run at a higher drawdown than the original design assumed. Tell bidders the lift method, planned rate, drawdown, water cut and pump setting depth. Ask the pump supplier for the solids limit of the exact model and ask the screen supplier for expected solids passing the screen. Then have one engineer compare them. If sand control is being added to an existing well, give the smallest restriction the assembly must pass.</p>
      <h2 id="records" className={h}>Which records should arrive with the screens?</h2>
      <ul className={ul}>
        <li>data sheet with type, opening, tolerance, open area and joint ratings;</li>
        <li>design validation summary showing the tested size and how it covers your size;</li>
        <li>slot or mesh inspection results by joint number;</li>
        <li>material certificates for pipe, wire or mesh, linked through <Link className={l} href={postUrl(getPost("heat-number-traceability-mill-certificates")!)}>heat number traceability</Link>;</li>
        <li>weld procedure, welder and non-destructive examination records;</li>
        <li>thread inspection and drift records;</li>
        <li>running, handling and storage instructions, with end protection and packing method.</li>
      </ul>
      <p className={p}>If you require the API Monogram, say so and check the licence as shown in the <Link className={l} href={postUrl(getPost("verify-api-monogram-license-composite-list-status-scope-marking-supplier-records")!)}>API Monogram verification guide</Link>. At delivery, inspect for crushed wire, torn mesh and debris inside the pipe before any joint goes to the rig.</p>
      <h2 id="compare" className={h}>How do you compare screen quotations?</h2>
      <p className={p}>Put each offer on one sheet: type, opening and tolerance, open area, validation grade, quality grade, joint ratings, maximum outside diameter, alloys, connection, retention evidence, records, delivery and exclusions. Reject no one for a different opening until you know whose sand data it used. Then ask one direct question: &quot;Who is responsible for the opening size?&quot; If the supplier only builds to your number, the selection risk stays with you. That may be acceptable, but it should be written down before award.</p>
      <h2 id="enquiry" className={h}>Where can you send a sand control requirement?</h2>
      <p className={p}>See the <Link className={l} href="/oil-and-gas/equipment/completion-artificial-lift/sand-control-screens-and-gravel-pack-tools">sand control screens and gravel pack tools</Link> page, or send the well data, particle size reports and quantities through the <Link className={l} href="/rfq">request for quotation page</Link>. Enquiries are reviewed and routed manually. Oillinko does not size screens, and specification, origin, conformity and availability must be verified for each offer.</p>
      <p className={p}>Sources were read on 31 December 2026. We read the published scope and contents lists of API Spec 19SS, ISO 17824 and ISO 13503-2, not their full text, so confirm clause requirements in the edition you buy under. Checklists without a source link are general procurement practice.</p>
    </Prose>
    <RelatedPosts post={post}/>
    <JsonLd data={[articleJsonLd(post), breadcrumbJsonLd(post)]}/>
    <CtaBand/>
  </>;
}
