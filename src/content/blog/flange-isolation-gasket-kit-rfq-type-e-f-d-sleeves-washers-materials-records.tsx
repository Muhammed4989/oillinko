import Link from "next/link";
import Image from "@/components/SiteImage";
import { CtaBand } from "@/components/ui";
import { BlogPostHeader, JsonLd, Prose, RelatedPosts, articleJsonLd, breadcrumbJsonLd } from "@/components/BlogChrome";
import { getPost, postUrl } from "@/lib/blog";

const post = getPost("flange-isolation-gasket-kit-rfq-type-e-f-d-sleeves-washers-materials-records")!;
const p = "mt-4 text-sm leading-relaxed text-muted sm:text-base";
const h = "mt-12 text-xl font-bold";
const l = "text-accent underline underline-offset-4";
const th = "border border-line px-3 py-2 text-left font-semibold";
const td = "border border-line px-3 py-2 align-top";
const ul = "mt-4 list-disc space-y-2 pl-6 text-sm leading-relaxed text-muted sm:text-base";

export default function Article() {
  return <>
    <BlogPostHeader post={post}/>
    <Prose post={post}>
      <p className={p}>A flange isolation kit RFQ should state, for every joint, the flange it fits (size, pressure class or PN, flange standard and facing), the gasket type (Type E full face, Type F raised face or Type D for ring-type joint grooves), the bolt diameter, quantity and length, the retainer, sealing element, sleeve and washer materials, the service fluid, pressure and temperature, the reason for isolation, and the marking, test and document requirements. &quot;Insulating gasket kit, 6 inch, Class 300&quot; names a joint size, but leaves open the gasket type, every material in the kit and whether the sleeves fit your studs.</p>
      <p className={p}>This guide is for pipeline, terminal and plant buyers ordering flange insulation or isolation kits, usually to separate a cathodically protected section from the rest of a system or to break a path between dissimilar metals. It is an enquiry checklist. Where isolation points go, and whether a flange kit or a monolithic isolating joint is the right device, is decided in the cathodic protection and piping design, not in the RFQ.</p>
      <figure className="mt-8">
        <Image src={post.image} width={1200} height={675} sizes="(max-width: 768px) 100vw, 768px" className="h-auto w-full rounded-xl border border-line" alt="Diagram showing six parts of a flange isolation kit RFQ: flange data, gasket type, bolting, materials, service and records."/>
        <figcaption className="mt-3 text-sm text-muted">Six parts of a flange isolation kit enquiry that let bidders quote the same kit.</figcaption>
      </figure>
      <h2 id="what" className={h}>What is in a flange isolation kit?</h2>
      <p className={p}>A kit replaces every metal path through a bolted flange joint with an insulating one. The gasket separates the flange faces, a sleeve around each bolt keeps the bolt off the bolt-hole bore, and insulating washers under the nuts keep the nut and its steel washer off the flange back face. Published kit lists from <a className={l} href="https://www.wermac.org/flanges/insulation_kit.html" rel="noopener">Wermac</a> and <a className={l} href="https://www.par-group.co.uk/sealing-and-jointing/specialist-gaskets-and-seals/flange-insulation-kits/" rel="noopener">PAR Group</a> both give one gasket per joint, one sleeve per bolt, and two insulating washers and two steel washers per bolt, so that both sides of the joint are isolated. Ask the bidder to list the contents and quantities per kit, because some quotes cover only the gasket, and a kit without sleeves and washers on both sides does not isolate the bolts.</p>
      <h2 id="type" className={h}>Type E, Type F or Type D: which gasket does the flange take?</h2>
      <p className={p}>The gasket type follows the flange facing, exactly as for an ordinary <Link className={l} href={postUrl(getPost("sheet-gasket-rfq-asme-b16-21-en-1514-1-material-thickness-type-records")!)}>sheet gasket</Link>. The three common types are described consistently in manufacturer and reference listings:</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Type</th><th className={th}>Shape</th><th className={th}>Typical flange</th><th className={th}>What to check</th></tr></thead>
          <tbody>
            <tr><td className={td}>E</td><td className={td}>Full face, flange outside diameter, with bolt holes</td><td className={td}>Flat-face or raised-face flanges where the whole face should be covered</td><td className={td}>Bolt-hole pattern and flange outside diameter; the full face also keeps debris out of the gap between flanges</td></tr>
            <tr><td className={td}>F</td><td className={td}>Ring inside the bolt circle</td><td className={td}>Raised-face flanges</td><td className={td}>The open gap outside the gasket; Wermac suggests flange band protectors so that dirt or water does not bridge it</td></tr>
            <tr><td className={td}>D</td><td className={td}>Insulating oval ring in the groove</td><td className={td}>Ring-type joint (RTJ) flanges</td><td className={td}>Ring number and groove; the faces stay apart only if the ring holds the stand-off gap</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>For an RTJ flange, give the ring number as you would for a metal ring; the <Link className={l} href={postUrl(getPost("rtj-gasket-rfq-ring-number-profile-material-hardness")!)}>RTJ gasket guide</Link> explains how ring numbers are read. Not every product line covers every type: Lamons, for example, lists its <a className={l} href="https://www.lamons.com/products/gaskets/flange-isolation/isomate/" rel="noopener">Isomate</a> range for flat and raised faces only, and its <a className={l} href="https://www.lamons.com/products/gaskets/flange-isolation/isoguard/" rel="noopener">Isoguard</a> range for raised face, flat face and ring-type joint flanges.</p>
      <h2 id="flange" className={h}>Which flange and bolting data does the bidder need?</h2>
      <ul className={ul}>
        <li>Nominal size, pressure class or PN and the flange standard, for example ASME B16.5, ASME B16.47 Series A or B, EN 1092-1 or API 6A. The <Link className={l} href={postUrl(getPost("asme-b16-5-flange-pressure-classes")!)}>ASME B16.5 pressure class guide</Link> explains the class designations.</li>
        <li>Facing: flat face, raised face or ring groove, and the mating flange if the two sides differ.</li>
        <li>Bolt diameter, thread, number of bolts and stud length. Sleeves and washers are sized to the bolt, and the stack of two insulating and two steel washers adds length, so check that the existing studs still give full nut engagement. The <Link className={l} href={postUrl(getPost("stud-bolt-nut-rfq-astm-a193-a194-grade-coating-length-records")!)}>stud bolt and nut guide</Link> covers ordering new studs if they are needed.</li>
        <li>Bore of the pipe, if the gasket inside diameter must match it, and any lining or coating on the flange faces.</li>
        <li>Whether studs and nuts are to be included in the kit or supplied separately.</li>
      </ul>
      <h2 id="materials" className={h}>Which materials should the RFQ name?</h2>
      <p className={p}>Name the material of each component, or state the service and ask the bidder to propose and justify them. Reference listings show a wide choice: gasket retainers in plain or neoprene-faced phenolic, nitrile-faced phenolic, glass-reinforced epoxy grades such as G10 and G11, G7 silicone-glass laminate or PTFE; sleeves in phenolic, polyester film (Mylar), polyethylene or glass-reinforced epoxy; and washers in phenolic or glass-reinforced epoxy, backed by plated steel washers. Retainer gaskets with a separate seal usually carry an elastomer or PTFE sealing element; Lamons lists EPDM, nitrile, PTFE and FKM (Viton) for Isoguard.</p>
      <p className={p}>The material choice sets the limits, and manufacturers state them per material rather than per kit. As published by Lamons on 21 December 2026, Isoguard retainers range from phenolic at -65 to 200 °F up to G11 at -100 to 392 °F and G7 at -100 to 428 °F, for pressure classes up to ASME Class 1500, API 5,000 psi and PN 250; the nitrile-faced Isomate is listed for -65 to 175 °F and ASME Class 150 to 300. Treat these as one manufacturer&apos;s figures, not general rules. Give the bidder your design and operating temperatures and pressures, the fluid, including hydrocarbons, water, H2S, CO2 and any chemicals, and ask for the data sheet of each material offered. If the joint must survive a fire, say so; a fire-rated isolation gasket is a different product from a standard phenolic kit, and the bidder should name the fire test and report.</p>
      <h2 id="service" className={h}>What should the RFQ say about the isolation duty?</h2>
      <p className={p}>Say why the joint is being isolated: separating a cathodically protected pipeline from a station or plant, separating two cathodic protection systems, or breaking a galvanic couple between dissimilar metals. For pipelines, isolation is covered by <a className={l} href="https://store.ampp.org/sp0286-2007-formerly-rp0286-electrical-isolation-of-cathodically-protected-pipelines" rel="noopener">AMPP (formerly NACE) SP0286</a>, <em>Electrical Isolation of Cathodically Protected Pipelines</em>, whose listed content covers isolation methods, a comparison of devices, specification, installation, field testing and maintenance. ISO 15589-1, the onshore pipeline cathodic protection standard, includes clauses on isolating joints; a <a className={l} href="https://webstore.ansi.org/preview-pages/ISO/preview_ISO+15589-1-2026.pdf" rel="noopener">third edition dated July 2026</a> is listed, so state which edition your project applies. The <Link className={l} href={postUrl(getPost("sacrificial-anode-rfq-iso-15589-dnv-rp-b401-alloy-dimensions-test-records")!)}>sacrificial anode guide</Link> covers the anode side of the same system.</p>
      <p className={p}>Also state where the joint is. The preview of the earlier NACE RP0286 edition says isolating devices should not be used in enclosed areas where combustible atmospheres are likely, and it limits its scope to cathodic protection voltages. If the joint is in a hazardous area, may see lightning or fault currents, or needs surge protection across it, leave that decision to the electrical and cathodic protection designers and include their requirement in the RFQ. Do not ask a gasket supplier to decide it.</p>
      <h2 id="tests" className={h}>Which tests and records should be requested?</h2>
      <ul className={ul}>
        <li>A kit list per joint: gasket type and dimensions, sleeve and washer sizes and quantities, steel washer material and coating, and the materials of each part.</li>
        <li>Material data sheets with the dielectric and temperature properties the manufacturer publishes for each material, identified by grade rather than by trade name alone.</li>
        <li>Marking: <a className={l} href="https://www.wermac.org/flanges/insulation_kit.html" rel="noopener">Wermac</a> notes that complete sets are commonly labelled with flange size, rating, type and material combination. Ask for that label on each kit, plus the purchase order line.</li>
        <li>Any electrical test the project requires on the assembled joint, with the method, test instrument and acceptance value written by your cathodic protection designer. Insulation resistance and isolation tests are usually done after installation, because a dry kit on the bench does not prove an assembled, wet joint is isolated.</li>
        <li>Installation instructions, including bolt tightening sequence and torque or load for the materials offered, and the warning not to damage sleeves when inserting studs. <Link className={l} href={postUrl(getPost("controlled-bolting-services-rfq-handover-guide")!)}>Controlled bolting services</Link> can be ordered with the kit if the joint is critical.</li>
        <li>Any product certification the project names, for example drinking water approval for water lines, with the certificate number and the exact product covered.</li>
      </ul>
      <h2 id="comparing" className={h}>How should you compare isolation kit quotations?</h2>
      <p className={p}>Put each offer in one table: flange size, class and facing, gasket type, retainer and seal material, sleeve material and length, insulating and steel washer material and thickness, quantities per kit, stated temperature and pressure range, fire rating if needed, studs included or not, marking, documents, manufacturing origin, delivery and validity. An offer that substitutes phenolic for a specified glass-reinforced epoxy, quotes only one insulating washer per bolt or omits the sleeves is a different kit, not a cheaper one. Ask for written confirmation of any deviation from the RFQ.</p>
      <p className={p}>To send an enquiry, see the Oillinko <Link className={l} href="/oil-and-gas/equipment/gaskets-seals/sheet-and-non-metallic-gaskets">sheet and non-metallic gaskets</Link> section, the <Link className={l} href="/oil-and-gas/equipment/gaskets-seals/ring-type-joint-gaskets">ring-type joint gaskets</Link> section for Type D kits, the <Link className={l} href="/oil-and-gas/equipment/pipeline-intervention/cathodic-protection-equipment">cathodic protection equipment</Link> section, or start from the <Link className={l} href="/">Oillinko catalogue</Link>. Enquiries are reviewed and routed manually; suitability, availability, manufacturing origin, conformity and commercial terms are confirmed for each request. This guide does not show that Oillinko or any listed company supplies a particular kit. Manufacturer pages, reference listings and standard listings were read on 21 December 2026; the texts of AMPP SP0286 and ISO 15589-1 were not reviewed here, so confirm requirements against the documents and editions your project applies.</p>
    </Prose>
    <RelatedPosts post={post}/>
    <JsonLd data={[articleJsonLd(post), breadcrumbJsonLd(post)]}/>
    <CtaBand/>
  </>;
}
