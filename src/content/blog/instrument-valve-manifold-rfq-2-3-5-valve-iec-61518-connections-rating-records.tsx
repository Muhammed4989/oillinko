import Link from "next/link";
import Image from "@/components/SiteImage";
import { CtaBand } from "@/components/ui";
import { BlogPostHeader, JsonLd, Prose, RelatedPosts, articleJsonLd, breadcrumbJsonLd } from "@/components/BlogChrome";
import { getPost, postUrl } from "@/lib/blog";

const post = getPost("instrument-valve-manifold-rfq-2-3-5-valve-iec-61518-connections-rating-records")!;
const p = "mt-4 text-sm leading-relaxed text-muted sm:text-base";
const h = "mt-12 text-xl font-bold";
const l = "text-accent underline underline-offset-4";
const th = "border border-line px-3 py-2 text-left font-semibold";
const td = "border border-line px-3 py-2 align-top";

export default function Article() {
  return <>
    <BlogPostHeader post={post}/>
    <Prose post={post}>
      <p className={p}>An instrument valve manifold RFQ should state the valve arrangement (2, 3 or 5 valve, or a block-and-bleed type), whether it mounts directly on the instrument or remotely, every end connection, the pressure and temperature it must hold, the body, seat, packing and bolting materials, and the tests and records required. &quot;3-valve manifold, stainless&quot; leaves most of that open, so two bids can describe manifolds that bolt to different instruments, seal differently and carry different ratings. Instrument valves are largely proprietary designs, which makes a complete enquiry more important, not less.</p>
      <p className={p}>This guide is for procurement, instrument and maintenance teams preparing an enquiry. It is not an installation, equalising or isolation procedure; those belong to the instrument manufacturer&apos;s instructions and the site&apos;s own rules.</p>
      <figure className="mt-8">
        <Image src={post.image} width={1200} height={675} sizes="(max-width: 768px) 100vw, 768px" className="h-auto w-full rounded-xl border border-line" alt="Diagram showing six parts of an instrument valve manifold RFQ: arrangement, mounting, connections, rating, materials and records."/>
        <figcaption className="mt-3 text-sm text-muted">Six parts of a manifold enquiry that let bidders quote the same item.</figcaption>
      </figure>
      <h2 id="arrangement" className={h}>Which manifold arrangement should the RFQ name?</h2>
      <p className={p}>Name the arrangement for each instrument tag. Manufacturer literature, such as the <a className={l} href="https://products.swagelok.com/c/203?clp=true" rel="noopener">Swagelok manifold range</a>, describes 2-valve manifolds for static pressure and liquid level duties, and 3-valve and 5-valve manifolds for differential pressure instruments. In a 3-valve differential pressure manifold, two valves isolate the high and low sides and one equalises them; 5-valve versions add vent or test valves. Block-and-bleed and double-block-and-bleed manifolds are separate patterns. Do not describe the function and leave the arrangement to the bidder: the valve count, the position of the vent and the handle layout all change the price and the way the item is used on site.</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Instrument duty</th><th className={th}>Arrangement usually asked for</th><th className={th}>State in the RFQ</th></tr></thead>
          <tbody>
            <tr><td className={td}>Gauge or static pressure transmitter</td><td className={td}>2-valve (isolate and vent) or block-and-bleed</td><td className={td}>Vent or test port, plug or connection on the vent</td></tr>
            <tr><td className={td}>Differential pressure or flow transmitter</td><td className={td}>3-valve or 5-valve</td><td className={td}>Equalising valve, vent or test valves, gas or liquid service</td></tr>
            <tr><td className={td}>Isolation from a process line</td><td className={td}>Block-and-bleed or double-block-and-bleed</td><td className={td}>Number of block valves, bleed position, the project&apos;s isolation requirement</td></tr>
          </tbody>
        </table>
      </div>
      <h2 id="mounting" className={h}>Direct mount or remote mount?</h2>
      <p className={p}>A direct-mount manifold bolts onto the transmitter flange; a remote-mount manifold sits on a panel, bracket or pipe stand and is connected to the instrument by tubing. For direct mounting on differential pressure instruments, <a className={l} href="https://webstore.iec.ch/publication/5536" rel="noopener">IEC 61518</a> sets mating dimensions between the instrument and a flanged-on shut-off device up to 413 bar, with type A (with spigot) and type B (without spigot) interfaces and requirements for seal rings, bolting and marking. Ask the bidder to confirm which interface type the manifold has and that it matches the installed or specified transmitter. For a replacement, give the transmitter make, model and flange details, as in the <Link className={l} href={postUrl(getPost("pressure-transmitter-replacement-rfq-range-output-hart-hazardous-area")!)}>pressure transmitter replacement guide</Link>. For remote mounting, state the bracket, any panel cut-out and the mounting orientation.</p>
      <h2 id="connections" className={h}>Which connections must be specified?</h2>
      <p className={p}>List the process inlet, the instrument outlet and every vent, drain or test port separately. Catalogues for the same series often offer several ends, for example female NPT, tube fittings in inch or metric sizes, and flanged ends, so &quot;1/2 inch&quot; alone is not enough. Give the thread type and size, the tube outside diameter and wall for tube ends, and the flange pattern for flanged ends. The <Link className={l} href={postUrl(getPost("npt-bspt-bspp-threaded-fitting-buyers-guide")!)}>threaded fitting guide</Link> explains why NPT, BSPT and BSPP are not interchangeable. If the tubing and fittings come from a different supplier, say which tube fitting system the manifold must connect to, and do not let bidders mix fitting components from different makers unless the project allows it.</p>
      <h2 id="rating" className={h}>How should pressure and temperature be stated?</h2>
      <p className={p}>Give the design pressure and temperature, the maximum operating case and any test pressure the manifold will see in place. Ask the bidder for the rated pressure at that temperature, not only the headline value. As an example, Swagelok states working pressures up to 6000 psig (413 bar) for some 316 stainless steel series with PTFE packing in its <a className={l} href="https://calgary-vancouver.swagelok.com/downloads/webcatalogs/EN/MS-02-445.pdf" rel="noopener">instrument manifold catalogue</a>; ratings change with packing, seat, material and temperature, and the catalogue gives them by model. If your piping specification names an instrument valve standard, state it. <a className={l} href="https://webstore.ansi.org/standards/mss/msssp992016" rel="noopener">MSS SP-99</a> covers steel and alloy instrument valves, including manifold valves, but it does not fix envelope dimensions and leaves selection of type, rating and material to the purchaser. Check the current edition before quoting its limits.</p>
      <h2 id="materials" className={h}>What material information is needed?</h2>
      <p className={p}>Name the body material and the wetted parts, then the seat type (metal or soft), the stem packing material and the bolting for direct-mount flanges. A change from PTFE to graphite packing, or from a soft seat to a metal seat, can change the temperature range, the leak-tightness and the price. For sour service, state the requirement and ask the bidder to confirm compliance for each wetted part, as in the <Link className={l} href={postUrl(getPost("nace-mr0175-iso-15156-sour-service-buyers-guide")!)}>NACE MR0175 / ISO 15156 guide</Link>. For seawater, chloride or offshore duty, say so, because a higher alloy may be needed. If the project requires material verification on arrival, see the <Link className={l} href={postUrl(getPost("positive-material-identification-xrf-oes-buyers-guide")!)}>positive material identification guide</Link>.</p>
      <h2 id="records" className={h}>Which tests and records should be requested?</h2>
      <p className={p}>Ask what each manifold is tested for before shipment, for example a shell test and a seat test, the test medium and the acceptance basis, and request a test certificate per serial number. The <Link className={l} href={postUrl(getPost("api-598-vs-iso-5208-valve-testing-buyers-guide")!)}>valve testing guide</Link> explains why a test standard should be named rather than assumed. Request material certificates for the body and wetted parts with the certificate type named, using the <Link className={l} href={postUrl(getPost("en-10204-material-certificates-explained")!)}>EN 10204 guide</Link>, and ask what marking is on the body: model, material, heat or batch code and flow direction where relevant. If the manifold is part of a diaphragm seal or hazardous-area instrument package, keep its records with that package.</p>
      <h2 id="comparing" className={h}>How should you compare manifold quotations?</h2>
      <p className={p}>Put the bids in one table: tag, arrangement, mounting, IEC 61518 type for direct mount, process, instrument and vent connections, rated pressure at design temperature, body material, seat, packing, bolting, tests, certificates, marking, delivery and validity. A lower price can mean a soft seat in place of a metal seat, PTFE in place of graphite, a different end connection or missing test records. Send clarifications to all bidders at the same time, as in the <Link className={l} href={postUrl(getPost("equipment-rfq-revision-control-bid-clarifications")!)}>RFQ revision control guide</Link>.</p>
      <p className={p}>To send an enquiry, see the Oillinko <Link className={l} href="/oil-and-gas/equipment/valves/needle-valves-and-instrument-manifolds">needle valves and instrument manifolds</Link> catalogue section, or start from the <Link className={l} href="/">Oillinko catalogue</Link>. Enquiries are reviewed and routed manually; suitability, availability, manufacturing origin, conformity and commercial terms are confirmed for each request. This guide does not show that Oillinko or any listed company supplies a particular manifold, and the ratings quoted here are examples from one manufacturer, not values for your item. Confirm every value against the standard, the quoted data sheet and the instrument manufacturer&apos;s instructions.</p>
    </Prose>
    <RelatedPosts post={post}/>
    <JsonLd data={[articleJsonLd(post), breadcrumbJsonLd(post)]}/>
    <CtaBand/>
  </>;
}
