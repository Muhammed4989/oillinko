import Link from "next/link";
import Image from "@/components/SiteImage";
import { CtaBand } from "@/components/ui";
import { BlogPostHeader, JsonLd, Prose, RelatedPosts, articleJsonLd, breadcrumbJsonLd } from "@/components/BlogChrome";
import { getPost, postUrl } from "@/lib/blog";

const post = getPost("meter-prover-rfq-small-volume-pipe-prover-master-meter-accessories-calibration-records")!;
const p = "mt-4 text-sm leading-relaxed text-muted sm:text-base";
const h = "mt-12 text-xl font-bold";
const l = "text-accent underline underline-offset-4";
const th = "border border-line px-3 py-2 text-left font-semibold";
const td = "border border-line px-3 py-2 align-top";
const ul = "mt-4 list-disc space-y-2 pl-6 text-sm leading-relaxed text-muted sm:text-base";
const nist = "https://nvlpubs.nist.gov/nistpubs/Legacy/hb/nisthandbook105-7.pdf";
const cfr = "https://www.law.cornell.edu/cfr/text/43/3174.11";
const paper = "https://imeko.org/publications/tc9-2019/IMEKO-TC9-2019-042.pdf";
const master = "https://standards.globalspec.com/std/10021153/api-mpms-4-5";
const calib = "https://online.standard.no/en/api-mpms-491";

export default function Article() {
  return <>
    <BlogPostHeader post={post}/>
    <Prose post={post}>
      <p className={p}>A meter prover RFQ should list every meter to be proved, with its type, pulse output and flow range, then give the liquid data, the pressure rating, the measurement rule that applies, and the calibration certificate you expect. State whether you want a small volume prover, a pipe prover or a master meter, or ask bidders to recommend one and show the calculation. For accessories, quote the model and serial number of the prover they must fit.</p>
      <p className={p}>This guide is for buyers of liquid meter provers, spare parts and proving accessories for pipelines, terminals and loading racks. It does not cover gas meter proving. The measurement engineer responsible for the metering system should approve the method and the final sizing.</p>
      <figure className="mt-8">
        <Image src={post.image} width={1200} height={675} sizes="(max-width: 768px) 100vw, 768px" className="h-auto w-full rounded-xl border border-line" alt="Diagram showing six parts of a meter prover RFQ: meters, liquid, prover type, sizing, accessories, and certificate."/>
        <figcaption className="mt-3 text-sm text-muted">Six items to settle before prover quotations can be compared.</figcaption>
      </figure>
      <h2 id="what" className={h}>What does a meter prover do?</h2>
      <p className={p}>A prover passes a known volume of liquid through the same line as the meter and compares the two. The result is a meter factor: the corrected prover volume divided by the volume the meter registered. If the prover volume is 1.0000 m³ and the meter registers 0.9990 m³, the meter factor is 1.0010. That factor is then applied to later readings, so an error in the prover passes into every invoice based on the meter.</p>
      <h2 id="types" className={h}>Which type of prover should you ask for?</h2>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Type</th><th className={th}>How it works</th><th className={th}>What to settle in the RFQ</th></tr></thead>
          <tbody>
            <tr><td className={td}>Small volume (compact) prover</td><td className={td}>A piston or other displacer travels through a precision cylinder between two detectors</td><td className={td}>Passes per run, pulse interpolation, seal material, drive power, fixed or trailer mounted</td></tr>
            <tr><td className={td}>Pipe prover, unidirectional or bidirectional</td><td className={td}>A sphere or piston travels through a calibrated length of pipe</td><td className={td}>Footprint, internal coating, sphere material, diverter valve and its leak check</td></tr>
            <tr><td className={td}>Master meter</td><td className={td}>A selected reference meter runs in series with the meter being proved</td><td className={td}>Meter technology, how it is itself proved, and how often</td></tr>
            <tr><td className={td}>Tank prover</td><td className={td}>Liquid fills a calibrated vessel and the level is read</td><td className={td}>Vapour handling, drain time, access and product return</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>API publishes these methods as parts of Chapter 4 of its Manual of Petroleum Measurement Standards (MPMS). <a className={l} href={master} rel="noopener">Chapter 4.5</a> covers displacement, turbine, Coriolis and ultrasonic meters used as master meters for single-phase liquid hydrocarbons. It does not cover master meters used to calibrate provers, which is a separate part, 4.9.3. Name the exact part and edition in the RFQ. &quot;To API MPMS&quot; alone does not say which method you want.</p>
      <h2 id="meter-data" className={h}>What meter and liquid data do bidders need?</h2>
      <ul className={ul}>
        <li>each meter tag, make, model, size and technology;</li>
        <li>pulse output: pulses per unit volume, maximum frequency and signal type;</li>
        <li>minimum, normal and maximum flow through each meter, not the station total;</li>
        <li>every liquid, with density, viscosity, vapour pressure, temperature range, and any wax, sand, water or H2S;</li>
        <li>operating and design pressure, and the pressure loss you can accept;</li>
        <li>line size, flange class and the location of the proving connections;</li>
        <li>whether the prover stays at one station or moves between sites.</li>
      </ul>
      <p className={p}>Flow rate and lubricity can change the choice of seals, so include light products as well as crude. If the meter itself is being replaced, use the <Link className={l} href={postUrl(getPost("coriolis-flowmeter-replacement-rfq-process-signal-interfaces")!)}>Coriolis flowmeter replacement guide</Link> first and size the prover for the new meter.</p>
      <h2 id="sizing" className={h}>How is a small volume prover sized?</h2>
      <p className={p}><a className={l} href={nist} rel="noopener">NIST Handbook 105-7</a> says the size is selected on the maximum flow rate of the meter to be tested. It lists common measuring sections from 20 L to 650 L and limits displacer velocity to 5 ft/s. Maximum flow is only the first check. The time the meter has to produce pulses matters too.</p>
      <p className={p}>Take an illustrative case: a 100 L prover at 500 m³/h. That flow is about 139 L/s, so each pass lasts about 0.72 seconds. With a meter giving 5,000 pulses per m³, one pass yields 500 pulses. Under API rules cited in US regulation, a run that gives fewer than 10,000 pulses needs pulse interpolation. Ask each bidder to show this calculation for your smallest and largest meter.</p>
      <p className={p}>A <a className={l} href={paper} rel="noopener">2019 conference paper by an Emerson author</a> explains why this matters for Coriolis meters. Coriolis and ultrasonic meters create their pulses electronically, so the signal may still be catching up when the displacer reaches the first detector. The paper uses &quot;total prove time&quot;: pass time multiplied by passes per run and number of runs. A larger prover, a larger meter or more passes can each help. Ask the meter manufacturer for its minimum total prove time and recommended damping setting, then ask the prover bidder to confirm it can meet them.</p>
      <h2 id="repeatability" className={h}>What repeatability should you require?</h2>
      <p className={p}>A repeatability figure means little without the number of runs. The same paper gives three pairs from API MPMS Chapter 4.8, all aimed at a meter factor uncertainty of 0.027% or better:</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Runs in the set</th><th className={th}>Allowed spread, highest to lowest meter factor</th></tr></thead>
          <tbody>
            <tr><td className={td}>5</td><td className={td}>0.0005 (0.05%)</td></tr>
            <tr><td className={td}>6</td><td className={td}>0.0006 (0.06%)</td></tr>
            <tr><td className={td}>10</td><td className={td}>0.0012 (0.12%)</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>Your contract or regulator may be stricter. For example, <a className={l} href={cfr} rel="noopener">43 CFR 3174.11</a>, which applies to oil measurement points under US Bureau of Land Management rules, requires five consecutive runs within 0.0005. It also requires displacement provers to be calibrated by the water-draw method. Projects elsewhere need their own legal metrology check. Do not copy a US clause into a contract without one.</p>
      <p className={p}>Keep two numbers apart when reading brochures. The 0.02% repeatability in NIST Handbook 105-7 is for calibrating the prover. The 0.05% figure is for five passes while proving a meter.</p>
      <h2 id="accessories" className={h}>Which meter prover accessories should be listed separately?</h2>
      <p className={p}>A low prover price often leaves out the parts needed to use it. Ask for a yes, no or price against each line:</p>
      <ul className={ul}>
        <li><strong>Detectors:</strong> switch type, spare detectors, and whether a change requires recalibration.</li>
        <li><strong>Displacer and seals:</strong> spare piston seals or spheres, material, and for spheres the inflation pump and sizing ring.</li>
        <li><strong>Electronics:</strong> prover controller, pulse interpolation, flow computer interface, cables and software licence.</li>
        <li><strong>Temperature and pressure:</strong> transmitters, thermowells and test wells at the prover and the meter, with certificates.</li>
        <li><strong>Valves:</strong> isolation valves with a means of proving there is no leak past them, plus vents and drains.</li>
        <li><strong>Leak check kit:</strong> equipment for testing displacer seals between calibrations.</li>
        <li><strong>Calibration kit:</strong> the special parts needed for water draw. NIST Handbook 105-7 says the system manufacturer must provide them.</li>
        <li><strong>Portable units:</strong> trailer, hoses or loading arms, earthing connection, spill tray and road documents.</li>
      </ul>
      <p className={p}>If you only need spares, send the nameplate photograph, serial number, the last calibration certificate and the old part number. Ask the supplier to state in writing whether fitting the part changes the calibrated volume. Anything that affects the detectors or the calibrated section should go to the measurement engineer before the prover is used again.</p>
      <h2 id="certificate" className={h}>What should the calibration certificate show?</h2>
      <p className={p}>NIST Handbook 105-7 lists the content for small volume provers. It is a useful checklist even outside the United States:</p>
      <ul className={ul}>
        <li>calibration method and medium, which should be water;</li>
        <li>base volume or volumes, and the expanded uncertainty;</li>
        <li>reference temperature and reference pressure;</li>
        <li>serial numbers and date;</li>
        <li>for a piston with a shaft on one side, which side was calibrated. The upstream and downstream volumes differ, so using the wrong one creates a fixed error.</li>
      </ul>
      <p className={p}>Check the reference temperature. The handbook notes that 60 °F (15.56 °C) is general in US petroleum use, while 15 °C is common internationally. Also ask how volume is defined: a unidirectional prover uses one pass, but a bidirectional prover uses the round trip.</p>
      <p className={p}>The water-draw, master meter and gravimetric methods each have their own part within <a className={l} href={calib} rel="noopener">API MPMS Chapter 4.9</a>, used together with Part 1, whose second edition dates from April 2022. Ask who will calibrate, where, with which traceable standards, and whether you may witness it. The <Link className={l} href={postUrl(getPost("iso-17025-laboratory-scope-test-report-equipment-rfq")!)}>ISO/IEC 17025 scope guide</Link> explains how to check that a laboratory is accredited for that measurement.</p>
      <h2 id="interval" className={h}>How often will the prover need recalibration?</h2>
      <p className={p}>The governing rule decides. NIST Handbook 105-7 sets a first check at six months for a new small volume prover, lets history shorten or extend the interval, and says it should not exceed three years. The US rule above requires master meters to be calibrated at least every 12 months, and new master meters to be calibrated immediately and again after three months. Price recalibration, transport and downtime over several years. A cheaper prover that must leave the site for every calibration can cost more.</p>
      <h2 id="mechanical" className={h}>What mechanical requirements belong in the RFQ?</h2>
      <p className={p}>State the piping or vessel code, flange rating, body and wetted materials, corrosion allowance, internal finish and hazardous-area classification. NIST Handbook 105-7 calls for a hydrostatic test at 150% of the maximum pressure rating and a corrosion-resistant or coated internal surface. Your project code may set a different test, so name the one that governs. For sour crude, give the H2S level and use the <Link className={l} href={postUrl(getPost("nace-mr0175-iso-15156-sour-service-buyers-guide")!)}>NACE MR0175 / ISO 15156 guide</Link>. Ask for the weight empty and full of water, lifting points and the clear space needed to remove the displacer.</p>
      <h2 id="fat" className={h}>What should the factory test prove?</h2>
      <ul className={ul}>
        <li>hydrostatic test record and the later seal leak test;</li>
        <li>repeat displacer launches and returns without sticking;</li>
        <li>detector signals and pulse interpolation checked against a known input;</li>
        <li>meter factor calculation checked by hand for one set of data;</li>
        <li>water-draw runs at two flow rates. NIST notes that a changed rate can reveal a steady leak that matching runs would hide.</li>
      </ul>
      <p className={p}>Put witness points and document approval into the order, as described in the <Link className={l} href={postUrl(getPost("inspection-test-plans-hold-vs-witness-points")!)}>inspection and test plan guide</Link>.</p>
      <h2 id="compare" className={h}>How do you compare prover quotations?</h2>
      <p className={p}>Use one sheet with these columns: prover type, base volume, flow range for your liquids, passes per run, total prove time, calibration uncertainty, pressure rating, materials, seals, electronics, accessories, calibration, site service and exclusions. Then ask every bidder the same question: &quot;Which meter on our list is the hardest for this prover, and why?&quot; A bidder that did the calculation can answer. Treat a very wide turndown claim as a starting point, because the displacer may handle a flow that your meter cannot be proved at.</p>
      <h2 id="enquiry" className={h}>Where can you send a prover or accessories enquiry?</h2>
      <p className={p}>See the <Link className={l} href="/oil-and-gas/equipment/terminal-loading-metering/meter-provers-and-calibration-accessories">meter provers and calibration accessories</Link> page, or send the meter list, liquid data and certificates through the <Link className={l} href="/rfq">request for quotation page</Link>. Enquiries are reviewed and routed manually. Oillinko does not calibrate provers or issue meter factors, and specification, origin, conformity and availability must be verified for each offer.</p>
      <p className={p}>Sources were read on 1 January 2027. NIST Handbook 105-7 dates from 1997 and cites older API section numbers. We read public listings for API MPMS, not its full text, and the Chapter 4.8 limits come from the 2019 paper, so confirm them in the edition your contract names. The US regulation was read on the Cornell Legal Information Institute site. Checklists without a source link are general procurement practice.</p>
    </Prose>
    <RelatedPosts post={post}/>
    <JsonLd data={[articleJsonLd(post), breadcrumbJsonLd(post)]}/>
    <CtaBand/>
  </>;
}
