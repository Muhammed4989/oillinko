import Link from "next/link";
import Image from "@/components/SiteImage";
import { CtaBand } from "@/components/ui";
import { BlogPostHeader, JsonLd, Prose, RelatedPosts, articleJsonLd, breadcrumbJsonLd } from "@/components/BlogChrome";
import { getPost, postUrl } from "@/lib/blog";

const post = getPost("air-cooled-heat-exchanger-rfq-api-661-ambient-fin-type-header-draft-noise-records")!;
const p = "mt-4 text-sm leading-relaxed text-muted sm:text-base";
const h = "mt-12 text-xl font-bold";
const l = "text-accent underline underline-offset-4";
const th = "border border-line px-3 py-2 text-left font-semibold";
const td = "border border-line px-3 py-2 align-top";
const ul = "mt-4 list-disc space-y-2 pl-6 text-sm leading-relaxed text-muted sm:text-base";
const basics = "https://files.chartindustries.com/hudson/BasicsofACHEBrochure-Web.pdf";
const s710 = "https://jip33.iogp.org/wp-content/uploads/2020/06/S-710v2020-06-Supplementary-Specification-to-API-Standard-661-Air-cooled-Heat-Exchangers.pdf";
const isoPreview = "https://cdn.standards.iteh.ai/samples/45638/1f8b66033d9e404684835d384ea1a369/ISO-13706-2011.pdf";

export default function Article() {
  return <>
    <BlogPostHeader post={post}/>
    <Prose post={post}>
      <p className={p}>An air-cooled heat exchanger RFQ should state the process duty and every operating case, the design inlet air temperature, the site altitude and layout, the design pressure and temperature, tube and header materials, header type, fin type, forced or induced draft, the noise limit and the API 661 edition with any project supplement. The air temperature deserves the most care. Two bidders who assume different summer air will offer different sizes for the same duty, and the smaller one will look cheaper.</p>
      <p className={p}>This guide is for buyers of a new air cooler, also called a fin-fan cooler, ACHE or, for condensing duty, an air-cooled condenser. It helps you write an enquiry that bidders can answer on the same basis. Thermal design, pressure design and material selection stay with the responsible engineers. For a unit cooled by water or another process stream, start with the <Link className={l} href={postUrl(getPost("shell-tube-heat-exchanger-rfq-thermal-mechanical-code-basis")!)}>shell-and-tube exchanger guide</Link>.</p>
      <figure className="mt-8">
        <Image src={post.image} width={1200} height={675} sizes="(max-width: 768px) 100vw, 768px" className="h-auto w-full rounded-xl border border-line" alt="Diagram showing six parts of an air-cooled heat exchanger RFQ: duty and ambient air, tube bundle and fins, header type, fans and draft, site and noise, and records."/>
        <figcaption className="mt-3 text-sm text-muted">Six parts of an air cooler enquiry. The air-side conditions belong on the data sheet beside the process duty.</figcaption>
      </figure>
      <h2 id="standard" className={h}>Which standard should the RFQ name?</h2>
      <p className={p}>Most oil and gas projects use API Standard 661. <a className={l} href="https://www.dinmedia.de/en/standard/api-std-661/192582756" rel="noopener">DIN Media</a> lists the seventh edition, dated July 2013. ISO 13706:2011 covers the same equipment; its <a className={l} href={isoPreview} rel="noopener">published preview</a> says it applies to units with horizontal bundles, although the basic concepts can be used for other layouts. Name one of them, with the edition, as the governing document, and name the pressure design code separately.</p>
      <p className={p}>Many operators add a supplement. IOGP S-710 is a public one, written as changes to API 661. This guide quotes the <a className={l} href={s710} rel="noopener">June 2020 version</a> to show what such a document can change. IOGP has since issued <a className={l} href="https://www.iogp.org/bookstore/product/s-710-air-cooled-heat-exchangers-v1-01/" rel="noopener">version 1.01</a>, so check which version your project calls up. A bidder who quotes &quot;API 661&quot; without seeing your supplement has priced a different unit.</p>
      <h2 id="air" className={h}>What design air temperature should you give?</h2>
      <p className={p}>Give the design inlet air temperature chosen by the process engineer, and say how it was chosen. Then add the lowest winter temperature, the site altitude and the prevailing summer wind. The process outlet can never be colder than the air entering the bundle, so a small change in the assumed air temperature matters most when the required outlet is close to ambient.</p>
      <p className={p}>The air reaching the fan can also be hotter than the weather data. A <a className={l} href="https://files.chartindustries.com/hudson/Hot-Air-Recirculation.pdf" rel="noopener">Hudson Products paper on hot air recirculation</a> lists the usual layout causes: units placed too close together downwind, obstructions downwind, neighbouring units at different heights, and forced and induced draft units mixed without a plan. Send the plot plan with nearby coolers, buildings and heat sources marked. Ask each bidder to state any allowance made for recirculated air.</p>
      <h2 id="draft" className={h}>Forced draft or induced draft?</h2>
      <p className={p}>In a forced draft unit the fan pushes air into the bundle. In an induced draft unit the fan sits on the other side and pulls air through it. The <a className={l} href={basics} rel="noopener">Hudson air cooler handbook</a> compares the two as follows.</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Question</th><th className={th}>Forced draft</th><th className={th}>Induced draft</th></tr></thead>
          <tbody>
            <tr><td className={td}>Air distribution over the bundle</td><td className={td}>Less uniform</td><td className={td}>Better</td></tr>
            <tr><td className={td}>Hot air recirculation</td><td className={td}>More likely</td><td className={td}>Less likely</td></tr>
            <tr><td className={td}>Sun, rain and hail on the tubes</td><td className={td}>Fully exposed</td><td className={td}>Partly covered by the plenum</td></tr>
            <tr><td className={td}>Access to fans and bundles</td><td className={td}>Easier</td><td className={td}>Harder; the plenum is removed to change a bundle</td></tr>
            <tr><td className={td}>Hot process inlet</td><td className={td}>Accepts higher temperatures</td><td className={td}>Fan parts sit in the hot air stream</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>The same handbook advises keeping the air leaving an induced draft unit to about 104 °C (220 °F), and considering forced draft when the process inlet is above about 177 °C (350 °F). These are one maker&apos;s guidelines. If the project has no fixed preference, ask for the bidder&apos;s choice with the reason, and require an alternative to be priced on its own line.</p>
      <h2 id="fins" className={h}>Which fin type should you specify?</h2>
      <p className={p}>Fins are usually aluminium, and the way they are fixed to the tube sets the temperature limit and how well the unit performs after some years. Never accept &quot;finned tube&quot; as a full description.</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Fin type</th><th className={th}>How it is attached</th><th className={th}>Operating temperature in the Hudson handbook</th></tr></thead>
          <tbody>
            <tr><td className={td}>Wrap-on, footed</td><td className={td}>Strip wound on the tube with a foot at the base</td><td className={td}>Below 121 °C (250 °F)</td></tr>
            <tr><td className={td}>Extruded</td><td className={td}>Fins formed from an aluminium sleeve bonded to the tube</td><td className={td}>Up to 316 °C (600 °F)</td></tr>
            <tr><td className={td}>Embedded</td><td className={td}>Strip set in a groove cut in the tube wall</td><td className={td}>Above 316 °C and below 399 °C (600 to 750 °F)</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>Other makers publish different limits, and API 661 has its own table in Annex A, so use the limit in your project specification. The handbook also warns that the bond of a wrap-on fin loosens in time and suggests derating it. Hudson sells extruded tube, so read its preference with that in mind. For an embedded fin, ask for the tube wall left under the groove. For a coastal or offshore site, ask how the bare tube ends are protected; S-710 calls for metallizing, sleeves or coating on extruded tube ends, and marine grade fin aluminium offshore.</p>
      <h2 id="headers" className={h}>Plug header or cover plate header?</h2>
      <p className={p}>The header is the box at each end of the tubes. A plug header has a threaded plug opposite every tube, so each tube can be reached without opening the whole box. A cover plate header has a bolted plate that comes off, which gives better access where fouling is heavy, at the cost of a large gasketed joint. State how the tubes will be cleaned and how often.</p>
      <p className={p}>Pressure may settle the question. S-710 does not allow cover plate headers above a tube-side design pressure of 3,000 kPa gauge (435 psig) or in hydrogen service. If the service is sour, say so on the data sheet and name the standard, as explained in the <Link className={l} href={postUrl(getPost("nace-mr0175-iso-15156-sour-service-buyers-guide")!)}>NACE MR0175 / ISO 15156 guide</Link>. Header welds, plugs and tube ends all depend on that one line.</p>
      <h2 id="control" className={h}>How will the outlet temperature be controlled in winter?</h2>
      <p className={p}>A cooler sized for the hottest day can overcool on a cold night. The Hudson handbook lists the normal ways to vary the airflow: louvers, two-speed motors, stopping fans in sequence, automatic variable pitch fans and variable frequency drives. It notes that louvers do not save fan power. Tell bidders the minimum flow case, the pour point, freezing point or hydrate temperature of the fluid, and the control signal available. If the fluid can freeze or set, ask for a priced winter option such as warm air recirculation or a heating coil. ISO 13706 has an annex on winterization that can be named in the RFQ.</p>
      <h2 id="noise" className={h}>How should the noise limit be written?</h2>
      <p className={p}>Give the limit, the place where it applies and whether it covers one fan, one bay or the whole bank. A limit for workers beside the unit and a limit at the plant fence are different requirements. A <a className={l} href="https://files.chartindustries.com/hudson/Design-Quite-ACHE.pdf" rel="noopener">Hudson paper on quiet air coolers</a> says a sound pressure limit close to the unit must be given as well as the sound power level, because one cannot be inferred from the other. Fan tip speed has the greatest effect on fan noise, so a strict limit can change the fan, its speed and the price. Set it before bids are invited.</p>
      <h2 id="line" className={h}>What should the RFQ include?</h2>
      <ul className={ul}>
        <li><strong>Process:</strong> fluid and composition, flow, inlet and outlet temperatures, inlet pressure, allowable pressure drop, fouling allowance, and the normal, maximum and turndown cases.</li>
        <li><strong>Air and site:</strong> design and minimum air temperature, altitude, wind, dust, salt or insects, available plot, and whether the unit stands on grade or on a pipe rack.</li>
        <li><strong>Bundle:</strong> design pressure and temperature, code, tube material, diameter and wall, fin type, header type and material, corrosion allowance, nozzle size and flange rating.</li>
        <li><strong>Fans:</strong> draft type, fans per bay, the duty required with one fan stopped, motor voltage and hazardous area classification, drive type and vibration switch. The <Link className={l} href={postUrl(getPost("replacement-electric-motors-nameplate-interface-rfq-guide")!)}>electric motor guide</Link> lists the motor details.</li>
        <li><strong>Scope:</strong> structure, walkways, ladders, louvers, screens, instruments, cabling, spare belts and plugs, and who assembles the bays at site.</li>
      </ul>
      <h2 id="records" className={h}>Which tests and records should be agreed before award?</h2>
      <p className={p}>Ask for the thermal and hydraulic calculation, the fan curve with the design point marked, pressure part calculations, material certificates, weld and examination records, the pressure test report and the noise data. The <Link className={l} href={postUrl(getPost("third-party-inspection-tpi-oil-and-gas-equipment")!)}>third-party inspection guide</Link> helps you set witness points.</p>
      <p className={p}>Two tests are often assumed and not priced. A shop run-in checks the mechanical parts. Where it is specified, S-710 asks for at least 15 minutes at design speed, with motor current, fan speed, noise and vibration recorded, on one bay for every ten identical bays. A performance test checks the cooling duty. According to a <a className={l} href="https://files.chartindustries.com/hudson/API-661-6th-Edition-ISO-13706-Summary.pdf" rel="noopener">Hudson summary of changes</a>, the previous API edition introduced ASME PTC 30 as the reference for it when one is specified. State whether you want either test, where, and who pays.</p>
      <h2 id="compare" className={h}>How should you compare air cooler offers?</h2>
      <p className={p}>Put these figures side by side before looking at price: design air temperature, bare tube surface, number of bays and tube rows, fin type, absorbed fan power, plot size, noise and shipping weight. A low price with a large difference in bare surface or fan power needs an explanation. Finned surface alone is a poor comparison, because it changes with fin height and spacing. Then read the deviation list against API 661 and your supplement line by line.</p>
      <p className={p}>To send a data sheet, use the Oillinko <Link className={l} href="/oil-and-gas/equipment/pressure-vessels-tanks/plate-exchangers-and-air-coolers">plate exchangers and air coolers</Link> section or start from the <Link className={l} href="/">Oillinko catalogue</Link>. If only the bundle of an existing unit must be replaced, say so and add the nameplate, drawings and photographs. Enquiries are reviewed and routed manually; suitability, availability, manufacturing origin, conformity and commercial terms are confirmed for each request. This guide does not show that Oillinko or any company named here supplies a particular air cooler. Sources were read on 24 December 2026. The full texts of API 661 and ISO 13706 were not reviewed, so check each requirement against the edition your project uses.</p>
    </Prose>
    <RelatedPosts post={post}/>
    <JsonLd data={[articleJsonLd(post), breadcrumbJsonLd(post)]}/>
    <CtaBand/>
  </>;
}
