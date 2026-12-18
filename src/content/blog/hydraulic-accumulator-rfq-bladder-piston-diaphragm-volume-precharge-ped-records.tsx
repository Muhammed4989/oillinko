import Link from "next/link";
import Image from "@/components/SiteImage";
import { CtaBand } from "@/components/ui";
import { BlogPostHeader, JsonLd, Prose, RelatedPosts, articleJsonLd, breadcrumbJsonLd } from "@/components/BlogChrome";
import { getPost, postUrl } from "@/lib/blog";

const post = getPost("hydraulic-accumulator-rfq-bladder-piston-diaphragm-volume-precharge-ped-records")!;
const p = "mt-4 text-sm leading-relaxed text-muted sm:text-base";
const h = "mt-12 text-xl font-bold";
const l = "text-accent underline underline-offset-4";
const th = "border border-line px-3 py-2 text-left font-semibold";
const td = "border border-line px-3 py-2 align-top";

export default function Article() {
  return <>
    <BlogPostHeader post={post}/>
    <Prose post={post}>
      <p className={p}>A hydraulic accumulator RFQ should state the accumulator type (bladder, piston or diaphragm), what it is for, the gas volume and the working pressures it must cycle between, the gas precharge and the temperature it refers to, the hydraulic fluid and temperature range, the connections, the pressure equipment rules and code the vessel must meet, the safety and isolation parts in scope, and the records you expect. &quot;Accumulator, 10 litre, 350 bar&quot; gives a size and a rating but not the duty, so two bidders can offer very different units against the same line.</p>
      <p className={p}>This guide is for maintenance, project and procurement teams buying new or replacement gas-loaded accumulators for hydraulic power units, valve actuators, wellhead control panels and similar circuits. It does not size an accumulator or design its protection. Those belong to the responsible hydraulic engineer and the rules that apply where it is installed.</p>
      <figure className="mt-8">
        <Image src={post.image} width={1200} height={675} sizes="(max-width: 768px) 100vw, 768px" className="h-auto w-full rounded-xl border border-line" alt="Diagram showing six parts of a hydraulic accumulator RFQ: type and duty, volume and pressures, precharge and temperature, fluid and seals, code and approvals, and safety block and records."/>
        <figcaption className="mt-3 text-sm text-muted">Six parts of an accumulator enquiry that let bidders quote the same duty.</figcaption>
      </figure>
      <h2 id="type" className={h}>Bladder, piston or diaphragm: which type should the RFQ name?</h2>
      <p className={p}>Name the type if your engineer has chosen one, or ask for options if not. The three common types separate the nitrogen from the oil in different ways, and that changes size range, mounting and maintenance.</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Item</th><th className={th}>Bladder</th><th className={th}>Piston</th><th className={th}>Diaphragm</th></tr></thead>
          <tbody>
            <tr><td className={td}>Separating element</td><td className={td}>Elastomer bag inside a forged or welded shell</td><td className={td}>Sliding piston with seals in a honed bore</td><td className={td}>Elastomer membrane in a small welded or screwed shell</td></tr>
            <tr><td className={td}>Typical use</td><td className={td}>Energy storage, shock and pulsation duties</td><td className={td}>Larger volumes, high flow, high pressure ratios; can be paired with extra gas bottles</td><td className={td}>Small volumes, damping, leakage make-up</td></tr>
            <tr><td className={td}>Points to state</td><td className={td}>Bladder material, mounting position, clearance above the gas valve</td><td className={td}>Seal material, any piston position indicator, separate gas bottles</td><td className={td}>Maximum precharge allowed for the membrane, whether the shell can be opened</td></tr>
            <tr><td className={td}>Spare parts</td><td className={td}>Bladder, gas valve, seal kit</td><td className={td}>Piston seal kit</td><td className={td}>Often replaced as a unit if the shell is welded</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>The European standard <a className={l} href="https://evs.ee/en/evs-en-14359-2017" rel="noopener">EN 14359:2017</a>, Gas-loaded accumulators for fluid power applications, covers bladder, diaphragm, piston and transfer types, and pressure vessels that add gas capacity. It sets requirements for materials, design, manufacture, testing and inspection, safety equipment configuration and documentation. It replaced EN 14359:2006+A1:2010; check the edition before you issue the enquiry.</p>
      <h2 id="duty" className={h}>What duty, volume and pressure data does the bidder need?</h2>
      <p className={p}>Describe the job: energy storage for a valve actuator or emergency stroke, leakage make-up, shock absorption, pulsation damping, or thermal expansion. Then give the numbers the bidder needs to check your sizing, using the same symbols as the manufacturers. A HYDAC <a className={l} href="https://betterfit-us.hydac.com/wp-content/uploads/Accumulator-Application-Guide.pdf" rel="noopener">accumulator application guide</a> defines p0 as gas precharge pressure, p1 as minimum working pressure and p2 as maximum working pressure, with V0 as the effective gas volume.</p>
      <ul className="mt-4 list-disc space-y-2 pl-6 text-sm leading-relaxed text-muted sm:text-base">
        <li>Minimum and maximum working pressure (p1 and p2) and the system relief valve setting.</li>
        <li>Fluid volume to be delivered between p2 and p1, and in what time; whether the change is slow (isothermal) or fast (adiabatic) is part of the sizing.</li>
        <li>Nominal gas volume, if your engineer has already sized it, and the maximum allowable pressure (PS) you want on the shell.</li>
        <li>Number of cycles per hour and expected service life, which matter for fatigue and seal wear.</li>
        <li>Flow rate in and out, which decides the fluid port size.</li>
      </ul>
      <p className={p}>If you replace an existing unit, send the nameplate photograph and the old datasheet. The <Link className={l} href={postUrl(getPost("pressure-vessel-nameplates-data-reports-replacement-rfq")!)}>pressure vessel nameplate guide</Link> explains which markings to capture. For valve actuator duties, the <Link className={l} href={postUrl(getPost("valve-actuator-replacement-rfq-compatibility")!)}>valve actuator replacement guide</Link> covers the actuator side.</p>
      <h2 id="precharge" className={h}>How should the gas precharge be specified?</h2>
      <p className={p}>Give the precharge pressure and the temperature it refers to, plus the minimum and maximum ambient temperature at site. Gas pressure rises and falls with temperature, so a precharge set in a warm workshop reads differently on a cold platform. The HYDAC guide asks for the precharge to be checked at both minimum and maximum ambient temperature when sizing, and gives starting points such as p0 = 0.9 × p1 for energy storage and 0.6 to 0.9 times the mean working pressure for shock absorption. Treat these as manufacturer guidance for its products; your engineer sets the value.</p>
      <p className={p}>Say what gas is used. A Hansa-Flex <a className={l} href="https://www.hansa-flex.de/fileadmin/hansaflex/Technical_Information/English/TI-Hydrospeicher_EN_web.pdf" rel="noopener">technical information sheet on hydraulic accumulators</a> states that accumulators must be filled only with nitrogen grade 4.0 (99.99 % by volume). Never accept air or oxygen. Also state whether the unit ships with a low transport fill or at working precharge, and who charges it at site. The same sheet says accumulators must be empty for air transport, and gives conditions for road transport; ask the bidder to confirm the shipping state that suits your route (see the <Link className={l} href={postUrl(getPost("air-freight-equipment-quotes-gross-volumetric-weight")!)}>air freight quotation guide</Link>).</p>
      <h2 id="fluid" className={h}>Which fluid, temperature and seal data matter?</h2>
      <p className={p}>Name the hydraulic fluid by type and product (mineral oil, water glycol, phosphate ester, biodegradable ester), its cleanliness class, and the fluid and ambient temperature range. The bladder, diaphragm or piston seals must suit all of these; nitrile, hydrogenated nitrile, fluorocarbon and low-temperature grades behave differently. Ask the bidder to state the elastomer it offers and its temperature limits. For spare bladders and seal kits held in store, the <Link className={l} href={postUrl(getPost("elastomer-seal-storage-shelf-life-records-buyers")!)}>elastomer storage and shelf life guide</Link> explains what records to request. The Hansa-Flex sheet recommends replacing all elastomer parts of an accumulator stored for more than five years before it is put into service.</p>
      <p className={p}>Specify the shell and fluid-port materials, any internal coating, and external paint for an offshore or coastal site. Corrosive or sour environments need their own material requirements; see the <Link className={l} href={postUrl(getPost("nace-mr0175-iso-15156-sour-service-buyers-guide")!)}>NACE MR0175 / ISO 15156 guide</Link> where it applies.</p>
      <h2 id="code" className={h}>Which pressure equipment rules and code should the RFQ name?</h2>
      <p className={p}>An accumulator is a pressure vessel, and the gas side decides how it is treated. In the EU, <a className={l} href="https://www.legislation.gov.uk/eudr/2014/68/article/4" rel="noopener">Article 4 of the Pressure Equipment Directive 2014/68/EU</a> brings in vessels for group 2 gases, such as nitrogen, with a volume over 1 litre and a product of PS and V over 50 bar·L, or with PS over 1,000 bar. Below those limits, equipment is built to sound engineering practice, must come with adequate instructions for use, and must not bear the CE marking. Above them, the conformity category, and so the role of a notified body, rises with PS × V. Under <a className={l} href="https://www.legislation.gov.uk/eudr/2014/68/article/13" rel="noopener">Article 13</a>, a vessel with several chambers takes the highest category of any chamber. (The links point to the published text of the Directive on legislation.gov.uk; use the current consolidated text on EUR-Lex for EU work.)</p>
      <p className={p}>Ask the bidder to state the category, the conformity assessment module and the notified body number for CE-marked units. Outside the EU, name the code and approval your site requires, for example ASME Boiler and Pressure Vessel Code Section VIII with its stamp, a national registration, or a classification society approval for vessels and offshore units. If the accumulator sits inside a skid or machine, say whether it is supplied loose or as part of an assembly, because that affects who issues which declaration.</p>
      <h2 id="safety" className={h}>Which safety and isolation parts are in scope?</h2>
      <p className={p}>Many quotations price the shell alone. List what you expect around it:</p>
      <ul className="mt-4 list-disc space-y-2 pl-6 text-sm leading-relaxed text-muted sm:text-base">
        <li>A pressure relief valve on the fluid side, with set pressure no higher than PS. The Hansa-Flex sheet notes that the PED calls for accumulators to be protected against exceeding the maximum allowable pressure, even small diaphragm units.</li>
        <li>An isolation valve and a manual or solenoid discharge valve to drain the fluid side before work.</li>
        <li>A pressure gauge or transmitter; the <Link className={l} href={postUrl(getPost("pressure-gauge-rfq-en-837-asme-b40-100-range-accuracy-case-connection-records")!)}>pressure gauge RFQ guide</Link> covers the data to give.</li>
        <li>A charging and gauging kit for the gas valve, if your team will check precharge.</li>
        <li>Clamps, brackets and a base ring sized for the weight and vibration.</li>
      </ul>
      <p className={p}>These parts are often combined in a safety and isolation block. The Hansa-Flex sheet says no rule requires a block as such; the functions can be fitted separately, and that sheet recommends a block for overpressure protection. State which approach you want so that offers are comparable. Never let anyone loosen a gas valve or fluid connection while the unit is under pressure.</p>
      <h2 id="records" className={h}>Which tests and records should be requested?</h2>
      <ul className="mt-4 list-disc space-y-2 pl-6 text-sm leading-relaxed text-muted sm:text-base">
        <li>Datasheet with type, nominal and effective gas volume, PS, temperature range, test pressure, precharge and the temperature it refers to.</li>
        <li>Nameplate or marking showing year of manufacture, serial number, allowable limits, volume and test pressure; Annex I 3.3 of the PED lists the marking for CE-marked units.</li>
        <li>Declaration of conformity or code data report, and certificate of the notified body or inspector where applicable.</li>
        <li>Pressure test report with medium, pressure and duration; the <Link className={l} href={postUrl(getPost("hydrostatic-test-reports-boundary-acceptance-traceability")!)}>hydrostatic test report guide</Link> lists what to check.</li>
        <li>Material certificates for the shell to the <Link className={l} href={postUrl(getPost("en-10204-material-certificates-explained")!)}>EN 10204</Link> type in your specification.</li>
        <li>Instructions for installation, charging, operation and maintenance, and the manufacturer&apos;s advice on recurring inspection.</li>
      </ul>
      <p className={p}>Recurring inspection is set by the law of the place of use. In Germany, for example, the Hansa-Flex sheet explains that intervals follow the Ordinance on Industrial Safety and Health (BetrSichV) and depend on the PS × V position of the vessel. Ask the supplier for the information your inspector will need, and record when the unit was last internally inspected if you buy from stock; the same sheet calls for a new internal inspection before commissioning an accumulator stored for more than two years.</p>
      <h2 id="comparing" className={h}>How should you compare accumulator quotations?</h2>
      <p className={p}>Put each offer in one table: type, nominal and effective gas volume, PS and temperature range, code and category, elastomer, shell material and finish, fluid and gas connections, precharge as shipped, safety block contents, mounting parts, documents, spares, manufacturing origin, delivery and validity. Check exclusions first; relief valves, clamps, charging kits and certification are common gaps. If a bidder proposes a different volume or type, ask for its sizing at your p1, p2 and temperatures so the comparison stays fair. Send answers to every bidder together, as described in the <Link className={l} href={postUrl(getPost("equipment-rfq-revision-control-bid-clarifications")!)}>RFQ revision control guide</Link>.</p>
      <p className={p}>To send an enquiry, see the Oillinko <Link className={l} href="/oil-and-gas/equipment/hydraulics-pneumatics/accumulators-and-hydraulic-safety-blocks">accumulators and hydraulic safety blocks</Link> section, or start from the <Link className={l} href="/">Oillinko catalogue</Link>. Enquiries are reviewed and routed manually; suitability, availability, manufacturing origin, conformity and commercial terms are confirmed for each request. This guide does not show that Oillinko or any listed company supplies a particular accumulator. Directive text, the EN 14359 listing and the manufacturer documents were checked on 18 December 2026; confirm every requirement against the edition you apply and your site&apos;s rules.</p>
    </Prose>
    <RelatedPosts post={post}/>
    <JsonLd data={[articleJsonLd(post), breadcrumbJsonLd(post)]}/>
    <CtaBand/>
  </>;
}
