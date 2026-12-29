import Link from "next/link";
import Image from "@/components/SiteImage";
import { CtaBand } from "@/components/ui";
import { BlogPostHeader, JsonLd, Prose, RelatedPosts, articleJsonLd, breadcrumbJsonLd } from "@/components/BlogChrome";
import { getPost, postUrl } from "@/lib/blog";

const post = getPost("nitrogen-helium-leak-testing-service-rfq-scope-acceptance-rate-gas-supply-records")!;
const p = "mt-4 text-sm leading-relaxed text-muted sm:text-base";
const h = "mt-12 text-xl font-bold";
const l = "text-accent underline underline-offset-4";
const th = "border border-line px-3 py-2 text-left font-semibold";
const td = "border border-line px-3 py-2 align-top";
const ul = "mt-4 list-disc space-y-2 pl-6 text-sm leading-relaxed text-muted sm:text-base";
const webb = "https://www.icheme.org/media/29637/hazards-32-paper-30-webb.pdf";
const hse = "https://www.hse.gov.uk/offshore/assets/docs/inspection-of-loss-of-containment.pdf";
const gs4 = "https://www.hse.gov.uk/pubns/gs4.pdf";
const csb = "https://www.csb.gov/assets/1/20/sb-nitrogen-6-11-03.pdf";
const baker = "https://dam.bakerhughes.com/m/5a665018ebb731da/original/20014_BH_PPS_P-M_PMS_FS_2008-N2-HE-LEAK-DET-A4.pdf";
const iso = "https://www.sis.se/en/produkter/testing/nondestructive-testing/iso-204852017/";

export default function Article() {
  return <>
    <BlogPostHeader post={post}/>
    <Prose post={post}>
      <p className={p}>An RFQ for nitrogen leak testing services should state the systems and joints to be tested, the type of leak test, the test pressure set by the owner, the acceptable leak rate per joint, who supplies the gas, and the records to be handed over. Plain nitrogen with soap solution suits many reinstatement tests. A nitrogen and helium mixture with a detector finds much smaller leaks and can put a number on them, but it needs more equipment and specialist time.</p>
      <p className={p}>This guide helps project, shutdown and maintenance buyers compare service offers. It is not a test procedure. Test pressures, exclusion zones and pass criteria belong to the owner&apos;s engineers and the approved work pack.</p>
      <figure className="mt-8">
        <Image src={post.image} width={1200} height={675} sizes="(max-width: 768px) 100vw, 768px" className="h-auto w-full rounded-xl border border-line" alt="Diagram showing six parts of a nitrogen and helium leak test RFQ: boundary, test type, pressure, leak rate, gas supply, and records."/>
        <figcaption className="mt-3 text-sm text-muted">Six parts of a leak test enquiry that bidders can price on the same basis.</figcaption>
      </figure>
      <h2 id="strength-vs-leak" className={h}>Is a leak test the same as a pressure test?</h2>
      <p className={p}>No. A strength test shows that equipment can carry pressure. A leak test shows that assembled joints are tight enough for service. A line can pass a hydrotest in the workshop and still leak at a flange that was opened later on site. UK HSE guidance note <a className={l} href={gs4} rel="noopener">GS4</a> calls it good practice to leak test only after the item has held pressure in a proof test. If you still need the strength test, buy it as a separate item using the <Link className={l} href={postUrl(getPost("hydrostatic-pressure-test-service-rfq-boundary-medium-gauges-records")!)}>hydrostatic test service guide</Link>.</p>
      <h2 id="types" className={h}>Which type of leak test should you ask for?</h2>
      <p className={p}>&quot;Nitrogen leak test&quot; can mean several things. A <a className={l} href={webb} rel="noopener">2022 IChemE paper</a> that previewed the Energy Institute&apos;s guidance on safe plant reinstatement describes five types. Naming the type in the RFQ removes the largest source of price differences.</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Type</th><th className={th}>How the paper describes it</th><th className={th}>What to settle in the RFQ</th></tr></thead>
          <tbody>
            <tr><td className={td}>Gross leak test</td><td className={td}>About 10% of maximum operating pressure, up to 10 barg, to find gross leaks</td><td className={td}>Is it the first step of a fuller test, or the only test?</td></tr>
            <tr><td className={td}>Reinstatement leak test</td><td className={td}>Inert medium, typically at 90 to 95% of the relief valve set pressure. With nitrogen, soap solution shows bubbles. Can detect about 8.5 Nm³ per year</td><td className={td}>Are joints taped? Who inspects each joint, and how is it recorded?</td></tr>
            <tr><td className={td}>Sensitive leak test</td><td className={td}>Uses technology such as a nitrogen and helium mixture with sensing instruments. Can detect about 0.14 Nm³ per year</td><td className={td}>Which leak rate is the limit, and how is the detector checked?</td></tr>
            <tr><td className={td}>Service leak test</td><td className={td}>Uses the process fluid during start-up, with a systematic leak search</td><td className={td}>Who has approved it, and why is an inert test not possible?</td></tr>
            <tr><td className={td}>Reverse integrity test</td><td className={td}>Uses special gaskets to test single joints. The joint does not see the full stresses of a full-pressure test</td><td className={td}>Which joints qualify, and who supplies the gaskets?</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>A pressure hold is different again. The gauge shows whether pressure falls, but nobody inspects each joint. On a large volume, a small leak may not move the gauge during a short hold. If a bidder offers only a hold test, record that as a deviation.</p>
      <h2 id="helium" className={h}>When is helium worth the extra cost?</h2>
      <p className={p}>Consider helium where a small leak matters: toxic or flammable gas, high pressure, enclosed modules, or joints that will be hard to reach after start-up. The same paper says the choice should follow the hazard of the process fluid and the consequence of a leak. For a low-hazard utility line, nitrogen and soap solution may be enough.</p>
      <p className={p}>As one contractor example, <a className={l} href={baker} rel="noopener">Baker Hughes describes</a> a mixture of 1% helium and 99% nitrogen raised in stages, with taped joints sampled by a probe and a stated sensitivity of 5 scf per year. That is close to the 0.14 Nm³ figure above. Treat it as one supplier&apos;s published claim, and ask every bidder for its own mixture, detection limit and evidence.</p>
      <h2 id="acceptance" className={h}>How should you write the acceptable leak rate?</h2>
      <p className={p}>&quot;No leaks&quot; is not a measurable limit, because every method has a detection limit. Ask the owner&apos;s engineer for a value with four parts:</p>
      <ul className={ul}>
        <li><strong>Rate and unit:</strong> for example scf per year or Nm³ per year, with the reference temperature and pressure.</li>
        <li><strong>Basis:</strong> per joint, per test pack, or both.</li>
        <li><strong>Gas:</strong> total test gas, or helium only. With a 1% mixture the two differ by a factor of about 100.</li>
        <li><strong>Action:</strong> what happens above the limit, who approves the repair, and which joints are retested.</li>
      </ul>
      <p className={p}>Do not copy a rate from an old project. For the detection method itself, <a className={l} href={iso} rel="noopener">ISO 20485:2017</a> describes techniques for finding a leak with a tracer gas and a detector specific to that gas. Ask bidders which technique they use and how they check the detector against a reference leak before and after the work.</p>
      <h2 id="boundary" className={h}>What must the test boundary show?</h2>
      <p className={p}>Attach marked-up P&amp;IDs and a numbered joint list. Include flanges, valve stems and bonnets, threaded and compression fittings, and small-bore instrument tubing, which is easy to miss. Mark the boundary valves too. A test can fail because gas passes through a closed valve into the next system, not because a joint leaks.</p>
      <p className={p}>An <a className={l} href={hse} rel="noopener">HSE guide for offshore inspectors</a> says a leak test procedure should detail the system, test fluid, pressure and hold time, valve positions, relief routes, vent and drain paths, inhibits and overrides, retest rules, and pass, fail and abort criteria. That list also works as a check on a bidder&apos;s sample procedure. Link the joint list to the assembly records described in the <Link className={l} href={postUrl(getPost("controlled-bolting-services-rfq-handover-guide")!)}>controlled bolting guide</Link>, so that each tested joint has one history.</p>
      <h2 id="gas" className={h}>How much nitrogen will the job need?</h2>
      <p className={p}>Give bidders the internal volume of each test pack, because gas supply often drives the plant and transport cost. A simple estimate multiplies volume by absolute pressure. A 50 m³ system taken to 70 barg holds about 50 × 71 = 3,550 m³ of gas at atmospheric pressure and the same temperature. This ignores compressibility, purging, leaks and retests, so it is only a sense check.</p>
      <p className={p}>Then ask whether nitrogen comes as liquid, in cylinders or from a membrane generator, and at what flow, purity and delivery temperature. Liquid nitrogen is extremely cold, so ask how the contractor prevents cold gas from reaching carbon steel or seals. Ask whether gas is moved from one test pack to the next, and price extra gas for a retest as a unit rate.</p>
      <h2 id="safety" className={h}>Which safety points belong in the enquiry?</h2>
      <p className={p}>Compressed gas stores far more energy than water at the same pressure. GS4 advises using water or another liquid instead of gas wherever possible to reduce stored energy, and HSE&apos;s inspector guide asks for the lowest-risk test fluid. Ask your engineer to record why a gas test at the chosen pressure is justified.</p>
      <p className={p}>Nitrogen is also an asphyxiation hazard. The <a className={l} href={csb} rel="noopener">US Chemical Safety Board bulletin</a> warns that a person may lose consciousness after one or two breaths, without warning. It cites the OSHA requirement to keep workplace oxygen between 19.5 and 23.5 percent. Ask bidders to describe, in their method statement:</p>
      <ul className={ul}>
        <li>exclusion zones, and how close work at pressure is avoided or justified;</li>
        <li>overpressure protection for the test pack and for connected systems;</li>
        <li>oxygen monitoring, ventilation and the safe vent location;</li>
        <li>rating, certification and restraint of temporary hoses and fittings;</li>
        <li>who can stop the test, and how depressurisation is confirmed before any joint is touched.</li>
      </ul>
      <h2 id="failed" className={h}>What happens when a joint leaks?</h2>
      <p className={p}>Settle this before award, because retests are a common extra. The IChemE paper warns against simply adding bolt load: if the joint was assembled correctly, more load may hide a fault that returns in service. Leaks should be investigated and the cause corrected. State how many retests the price includes, who re-makes the joint, and the standby rate while that work is done.</p>
      <h2 id="records" className={h}>Which records should the contractor hand over?</h2>
      <ul className={ul}>
        <li>approved procedure and marked-up drawings, with revisions;</li>
        <li>joint register with result, measured rate, date and inspector;</li>
        <li>pressure and temperature log for each test pack;</li>
        <li>gas mixture certificate and the measured helium content;</li>
        <li>calibration certificates for gauges and detectors, as covered in the <Link className={l} href={postUrl(getPost("pressure-gauge-calibration-certificate-buyers-guide")!)}>gauge certificate guide</Link>;</li>
        <li>failed joints, cause, repair and retest result;</li>
        <li>list of joints not tested, with the alternative check that was approved;</li>
        <li>final condition of the system, such as depressurised or left under nitrogen.</li>
      </ul>
      <p className={p}>The list of untested joints matters most. It tells operations where to look during start-up. Use the <Link className={l} href={postUrl(getPost("inspection-test-plans-hold-vs-witness-points")!)}>hold and witness point guide</Link> to set who attends each stage.</p>
      <h2 id="compare" className={h}>How do you compare leak testing quotations?</h2>
      <p className={p}>Use one row per test pack. Compare the number of joints, test type, pressure, detection limit, gas quantity, crew and shift pattern, equipment footprint, included retests, standby rate, mobilisation and report date. A day rate and a price per test pack cannot be compared until you apply the same number of days, joints and retests to both. If drying or purging is also needed, list it separately, as in the <Link className={l} href={postUrl(getPost("pipeline-precommissioning-service-rfq-scope-handover")!)}>pipeline pre-commissioning guide</Link>.</p>
      <h2 id="enquiry" className={h}>Where can you send a leak testing requirement?</h2>
      <p className={p}>Use the Oillinko <Link className={l} href="/oil-and-gas/services/nitrogen-purging-and-helium-leak-testing">nitrogen purging and helium leak testing</Link> page or start from the <Link className={l} href="/">Oillinko catalogue</Link>. Attach the drawings, joint list, volumes, pressures, site location and dates. Enquiries are reviewed and routed manually. Contractor competence, regional coverage, availability and commercial terms are confirmed for each request, and this guide does not show that Oillinko performs leak testing itself.</p>
      <p className={p}>Sources were read on 29 December 2026. The full Energy Institute guidance and ISO 20485 were not reviewed; the paper above previews the first, and only the public scope of the second was read. Points without a source link are general procurement practice and do not replace your project specification.</p>
    </Prose>
    <RelatedPosts post={post}/>
    <JsonLd data={[articleJsonLd(post), breadcrumbJsonLd(post)]}/>
    <CtaBand/>
  </>;
}
