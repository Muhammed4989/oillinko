import Link from "next/link";
import Image from "@/components/SiteImage";
import { CtaBand } from "@/components/ui";
import { BlogPostHeader, JsonLd, Prose, RelatedPosts, articleJsonLd, breadcrumbJsonLd } from "@/components/BlogChrome";
import { getPost, postUrl } from "@/lib/blog";

const post = getPost("gre-grp-pipe-rfq-iso-14692-pressure-temperature-joints-fittings-records")!;
const p = "mt-4 text-sm leading-relaxed text-muted sm:text-base";
const h = "mt-12 text-xl font-bold";
const l = "text-accent underline underline-offset-4";
const th = "border border-line px-3 py-2 text-left font-semibold";
const td = "border border-line px-3 py-2 align-top";
const ul = "mt-4 list-disc space-y-2 pl-6 text-sm leading-relaxed text-muted sm:text-base";
const part1 = "https://knowledge.bsigroup.com/products/petroleum-and-natural-gas-industries-glass-reinforced-plastics-grp-piping-vocabulary-symbols-applications-and-materials";
const part1Draft = "https://cdn.standards.iteh.ai/samples/30011/51f2d6b24ba44393af95dfc8b71bb373/SIST-EN-ISO-14692-1-2017.pdf";
const part2 = "https://cdn.standards.iteh.ai/samples/30012/eabd3ee736ff49b0983189f01c7c39f8/SIST-EN-ISO-14692-2-2017.pdf";
const part3 = "https://cdn.standards.iteh.ai/samples/62258/90932e7df11e4a228833523d252f677b/ISO-14692-3-2017.pdf";
const api15hr = "https://www.api.org/~/media/files/publications/whats%20new/15hr_e4%20pa.pdf";
const datasheet = "https://assets.nov.com/NCP4N68N/at/qdz3z8-1lkmyw-b3lcg1/MOS2400ENG_Bondstrand_2400_Series_Product_Data.pdf";
const guide = "https://futurepipe.com/wp-content/uploads/2024/07/Wavistrong-Installation-Guide.pdf";

export default function Article() {
  return <>
    <BlogPostHeader post={post}/>
    <Prose post={post}>
      <p className={p}>A GRE or GRP pipe RFQ should state the fluid, the design pressure and temperature as pairs, the design life, the resin type, the standard and edition, the joint type, the full list of fittings and flanges, whether the line is buried or above ground, any fire or conductivity requirement, and the tests and records. Ask each bidder for the pressure rating at your temperature and design life, for the pipe, the fittings and the joints. A pressure class alone does not tell you that.</p>
      <p className={p}>This guide is for buyers of glass-reinforced piping for produced water, firewater, seawater, cooling water and similar services. GRP is the general term for glass-reinforced plastic. GRE is the epoxy version. Thermoplastic pipe such as HDPE is a different product and is not covered. Your piping engineer remains responsible for the material choice, the stress analysis and the support design.</p>
      <figure className="mt-8">
        <Image src={post.image} width={1200} height={675} sizes="(max-width: 768px) 100vw, 768px" className="h-auto w-full rounded-xl border border-line" alt="Diagram showing six parts of a GRE and GRP pipe RFQ: fluid and duty, standard, rating, joints, fittings and supports, and tests and records."/>
        <figcaption className="mt-3 text-sm text-muted">Six parts of a GRE or GRP pipe enquiry. Pipe, fittings and joints need to meet the same duty.</figcaption>
      </figure>
      <h2 id="standard" className={h}>Which standard should the RFQ name?</h2>
      <p className={p}>Choose the standard from the service, then give its edition. These are three starting points.</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Standard</th><th className={th}>What its published scope says</th><th className={th}>Point to check</th></tr></thead>
          <tbody>
            <tr><td className={td}>ISO 14692:2017, Parts 1 to 4</td><td className={td}>GRP piping for offshore topsides, also usable for similar onshore services such as produced water and firewater</td><td className={td}>Joints must be able to carry axial thrust</td></tr>
            <tr><td className={td}>API 15HR, 4th edition, 2016</td><td className={td}>High-pressure fibreglass line pipe rated 500 to 5,000 psi (3.45 to 34.5 MPa)</td><td className={td}>Mechanical connections only; thermoplastic resins excluded</td></tr>
            <tr><td className={td}>API 15LR</td><td className={td}>Named by API 15HR for low-pressure fibreglass line pipe</td><td className={td}>Confirm the edition and size range with the bidder</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>The ISO wording is in the <a className={l} href={part1} rel="noopener">BSI listing for Part 1</a>, which shows the 2017 edition as current and under review. The API wording is in the <a className={l} href={api15hr} rel="noopener">API 15HR announcement</a>. Buried water and sewer lines may belong under another standard, so do not add ISO 14692 to every fibreglass enquiry by habit.</p>
      <p className={p}>Part 2 of ISO 14692 covers qualification and manufacture. Part 3 covers system design, and Part 4 covers fabrication, installation, inspection and maintenance. An order that names Part 2 only buys qualified components. It does not say who designs the system or who installs it.</p>
      <h2 id="rating" className={h}>Why is the pressure class not enough?</h2>
      <p className={p}>Glass-reinforced pipe is rated for long-term loading, so time and temperature are part of the rating. Under the <a className={l} href={part2} rel="noopener">published preview of ISO 14692-2:2017</a>, the manufacturer declares a maximum pressure rating called MPR, with the temperature written beside it. For GRE the default is 65 °C. For polyester and vinyl ester pipe it is 21 °C. The declared data are based on a standard design life of 20 years.</p>
      <p className={p}>Two offers with the same number may therefore describe different things. A rating at 21 °C and a rating at 65 °C are not equal. Neither one answers a duty at 85 °C or a 30-year project without further work by the manufacturer.</p>
      <p className={p}>One <a className={l} href={datasheet} rel="noopener">manufacturer&apos;s 2014 data sheet</a> shows the effect. It gives a 20-year hydrostatic design basis of 161 N/mm² at 65 °C and 121 N/mm² at 93 °C for the same GRE pipe. That is a fall of about 25% in the material value used for wall design. It is one maker&apos;s figure and not a derating rule for other products.</p>
      <p className={p}>Write every operating case as a pair: pressure with temperature, including start-up, shutdown, cleaning and upset cases. Add vacuum, water hammer and pressure cycling. The same data sheet limits surge to 150% of rated pressure. ISO 14692-2 has separate factors for design life, chemical degradation and cyclic loading, so ask which values the bidder used.</p>
      <h2 id="resin" className={h}>How should you describe the fluid and the resin?</h2>
      <p className={p}>Send the full fluid analysis, not just &quot;water&quot;. Include salts, hydrocarbons, dissolved gases, pH, solids, biocides and any cleaning chemical. State the maximum temperature of each. Then ask the manufacturer to confirm in writing that the resin, the liner and the adhesive suit that fluid at that temperature. The table of applications in ISO 14692-1 warns that some services, including hydrochloric acid and sodium hypochlorite, need a barrier liner and may need a special resin.</p>
      <p className={p}>If you leave the resin open, say so and ask bidders to name it. &quot;GRP pipe&quot; can be answered with polyester, vinyl ester or epoxy, and the prices will not be comparable.</p>
      <h2 id="joints" className={h}>Which joint type should you ask for?</h2>
      <p className={p}>The joint decides whether the line can hold itself together. A restrained joint resists the pull created by internal pressure. An unrestrained joint does not, and needs soil, anchors or thrust blocks to do that work. The descriptions below follow one <a className={l} href={guide} rel="noopener">manufacturer&apos;s installation guide</a>.</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Joint</th><th className={th}>Pull resistance</th><th className={th}>What to settle in the RFQ</th></tr></thead>
          <tbody>
            <tr><td className={td}>Adhesive bonded</td><td className={td}>Bonded joint; confirm the rating</td><td className={td}>Adhesive kits, shelf life, shaving tools, heating blankets, trained jointers</td></tr>
            <tr><td className={td}>Laminated</td><td className={td}>Bonded joint; confirm the rating</td><td className={td}>Resin and glass materials, curing method, site conditions</td></tr>
            <tr><td className={td}>O-ring with locking key</td><td className={td}>Restrained, can be used above ground</td><td className={td}>O-ring compound, number of keys, pulling equipment</td></tr>
            <tr><td className={td}>O-ring without key</td><td className={td}>Unrestrained, for example buried lines</td><td className={td}>Anchoring, allowable angle, soil data</td></tr>
            <tr><td className={td}>Flanged</td><td className={td}>Depends on the flange design</td><td className={td}>Drilling, gasket, washers, bolt torque limit</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>The guide notes that the locked O-ring joint can be taken apart but is not designed for that. If you need regular access, ask for flanges at those points. Shaving spigots on site is normal when lengths are adjusted, so ask who supplies the shaver for each size.</p>
      <h2 id="fittings" className={h}>What should the fittings and flange list include?</h2>
      <p className={p}>ISO 14692-3 says GRP products are proprietary, so sizes and fittings can be limited by the supplier. It also says some GRP fittings are longer and bulkier than the metal equivalent. A layout drawn with steel fitting dimensions may not work. Send the isometrics with the enquiry and ask for the bidder&apos;s own dimensions before the layout is frozen.</p>
      <ul className={ul}>
        <li><strong>Pipe:</strong> size basis (inside or outside diameter), quantity, pressure class, standard length and end type.</li>
        <li><strong>Fittings:</strong> angle and radius of bends, tees, reducers, saddles and branch sizes, all with the same rating basis as the pipe.</li>
        <li><strong>Flanges:</strong> drilling standard and class. Class 150 drilling to ASME B16.5 describes the bolt pattern and not the pressure rating of the GRP flange. The <Link className={l} href={postUrl(getPost("asme-b16-5-flange-pressure-classes")!)}>flange class guide</Link> explains what the class means on steel.</li>
        <li><strong>Tie-ins:</strong> the material, facing and drilling of every steel flange, valve or pump nozzle that meets the GRP line, and the gasket type. See the <Link className={l} href={postUrl(getPost("sheet-gasket-rfq-asme-b16-21-en-1514-1-material-thickness-type-records")!)}>sheet gasket guide</Link>.</li>
        <li><strong>Spools:</strong> which sections are made in the factory. ISO 14692-3 recommends prefabricated spools where possible to reduce site work.</li>
      </ul>
      <h2 id="supports" className={h}>How do supports change the cost?</h2>
      <p className={p}>GRP pipe is lighter than steel but also more flexible, so small sizes need closer supports. The figures below are single-span lengths at 21 °C from the 2014 data sheet, for the maker&apos;s 16 bar class. They show why a steel support layout cannot be reused without a check.</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Size</th><th className={th}>Total wall</th><th className={th}>Single span</th><th className={th}>Continuous span</th></tr></thead>
          <tbody>
            <tr><td className={td}>DN 50</td><td className={td}>2.3 mm</td><td className={td}>2.8 m</td><td className={td}>4.2 m</td></tr>
            <tr><td className={td}>DN 100</td><td className={td}>2.5 mm</td><td className={td}>3.5 m</td><td className={td}>5.2 m</td></tr>
            <tr><td className={td}>DN 200</td><td className={td}>4.2 mm</td><td className={td}>4.9 m</td><td className={td}>7.3 m</td></tr>
            <tr><td className={td}>DN 300</td><td className={td}>6.0 mm</td><td className={td}>5.9 m</td><td className={td}>8.9 m</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>The <a className={l} href={part3} rel="noopener">preview of ISO 14692-3:2017</a> asks for soft-lined supports, says to avoid point loads, and requires valves and other heavy items to be supported, independently if needed. Ask whether the offer includes support spacing, saddles, anchors and a stress report. If it does not, someone else must price that work.</p>
      <h2 id="fire" className={h}>When should fire and conductivity be specified?</h2>
      <p className={p}>In ISO 14692-2, electrical conductivity, fire performance, impact resistance, potable water certification and low-temperature performance appear as optional qualification requirements. If your project needs one of them, the RFQ must ask for it. State the test standard, the acceptance level and whether fittings and joints are included. For conductive pipe, ask for the adhesive as well, because it is made in conductive and non-conductive versions. For firewater, say whether the line is normally full or dry, and get the fire test basis from your safety engineer.</p>
      <h2 id="records" className={h}>Which tests and records should you request?</h2>
      <p className={p}>ISO 14692-2 lists factory checks for hydrostatic pressure, degree of cure, glass content, visual condition and key dimensions, plus Barcol hardness, which it applies to polyester and vinyl ester. Its documentation clause covers qualification reports, production quality control records and raw material certificates. Ask for these items:</p>
      <ul className={ul}>
        <li>The declared MPR with its temperature, and the qualification report that covers the offered size, class, fitting and joint.</li>
        <li>The factors used for design life, chemical degradation and cyclic loading.</li>
        <li>Mill hydrostatic test pressure and results, for pipe and for spools.</li>
        <li>Degree of cure, glass content and dimensional records linked to the marking on each item.</li>
        <li>Adhesive and resin batch numbers with expiry dates at delivery.</li>
        <li>Jointing instructions and the qualification certificate of each person who will make joints.</li>
      </ul>
      <p className={p}>Agree inspection points before production, using an <Link className={l} href={postUrl(getPost("inspection-test-plans-hold-vs-witness-points")!)}>inspection and test plan</Link>. The field test needs its own agreement. The installation guide says allowable test pressures shall be agreed with the pipe manufacturer, and advises testing in sections. The <Link className={l} href={postUrl(getPost("hydrostatic-pressure-test-service-rfq-boundary-medium-gauges-records")!)}>hydrostatic test service guide</Link> lists the remaining scope.</p>
      <h2 id="delivery" className={h}>What should you check at delivery?</h2>
      <p className={p}>The guide describes GRE as more prone to impact damage because the resin is brittle. Check for scratches, cracks, damaged ends and unprotected flange faces before signing. Pipe should be stored on flat, clean supports and not directly on the ground. The guide limits stacking to 1.5 m or two layers, whichever is higher, and says spools must not be stacked. Put unloading and storage in the quotation request, since damaged ends can stop the work.</p>
      <h2 id="compare" className={h}>How should you compare GRE and GRP pipe offers?</h2>
      <p className={p}>Use one table for all bidders: standard and edition, resin, rating with temperature and design life, joint type, fitting dimensions, test scope, tools and adhesive, training or supervision, and engineering included. Compare the installed scope. A low price per metre can leave out adhesive kits, shavers, flange gaskets and site supervision. If steel is still an option, the <Link className={l} href={postUrl(getPost("api-5l-line-pipe-rfq-grade-psl-dimensions-records")!)}>API 5L line pipe guide</Link> covers that enquiry, and the <Link className={l} href={postUrl(getPost("bulk-piping-material-rfq-mto-piping-class-allowances-equivalent-offers")!)}>bulk piping guide</Link> helps with the material list.</p>
      <p className={p}>To send a requirement, use the Oillinko <Link className={l} href="/oil-and-gas/equipment/pipe-tubing/gre-grp-and-thermoplastic-piping">GRE, GRP and thermoplastic piping</Link> section or start from the <Link className={l} href="/">Oillinko catalogue</Link>. Attach the line list, isometrics and fluid analysis. Enquiries are reviewed and routed manually; suitability, availability, manufacturing origin, conformity and commercial terms are confirmed for each request. This guide does not show that Oillinko supplies, or is linked to, the makes cited here.</p>
      <p className={p}>Sources were read on 26 December 2026. Only previews and published summaries of ISO 14692 and API 15HR were reviewed. The <a className={l} href={part1Draft} rel="noopener">preview of Part 1</a> shows the 2014 draft text, which includes an enquiry sheet for buyers in Annex D. Check it, and each requirement above, in the full edition your project uses.</p>
    </Prose>
    <RelatedPosts post={post}/>
    <JsonLd data={[articleJsonLd(post), breadcrumbJsonLd(post)]}/>
    <CtaBand/>
  </>;
}
