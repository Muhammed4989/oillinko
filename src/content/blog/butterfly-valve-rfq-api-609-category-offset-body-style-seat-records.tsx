import Link from "next/link";
import Image from "@/components/SiteImage";
import { CtaBand } from "@/components/ui";
import { BlogPostHeader, JsonLd, Prose, RelatedPosts, articleJsonLd, breadcrumbJsonLd } from "@/components/BlogChrome";
import { getPost, postUrl } from "@/lib/blog";

const post = getPost("butterfly-valve-rfq-api-609-category-offset-body-style-seat-records")!;
const p = "mt-4 text-sm leading-relaxed text-muted sm:text-base";
const h = "mt-12 text-xl font-bold";
const l = "text-accent underline underline-offset-4";
const th = "border border-line px-3 py-2 text-left font-semibold";
const td = "border border-line px-3 py-2 align-top";

export default function Article() {
  return <>
    <BlogPostHeader post={post}/>
    <Prose post={post}>
      <p className={p}>A butterfly valve RFQ should name the product standard and, for API 609, the category (A or B), the disc design (concentric, double offset or triple offset), the body style (wafer, lug or double flanged, and long or short pattern), the size and pressure class, the seat and disc materials, the shutoff required in each flow direction, the operator, and the tests and records. &quot;DN 200 butterfly valve, PN 16&quot; leaves almost all of that open, so one bidder can quote a rubber-lined concentric valve and another a metal-seated triple offset valve, at very different prices and for very different duties.</p>
      <p className={p}>This guide is for procurement, piping and maintenance teams preparing an enquiry. It does not select a valve type for a service; that decision belongs to the project&apos;s piping and process engineers and the valve manufacturer.</p>
      <figure className="mt-8">
        <Image src={post.image} width={1200} height={675} sizes="(max-width: 768px) 100vw, 768px" className="h-auto w-full rounded-xl border border-line" alt="Diagram showing six parts of a butterfly valve RFQ: standard and category, disc design, body style, rating, seat and materials, and tests and records."/>
        <figcaption className="mt-3 text-sm text-muted">Six parts of a butterfly valve enquiry that let bidders quote the same valve.</figcaption>
      </figure>
      <h2 id="standard" className={h}>Which standard and category should the RFQ name?</h2>
      <p className={p}>State the product standard your piping specification requires. For oil, gas and process piping this is often <a className={l} href="https://www.api.org/~/media/files/publications/whats%20new/609_e8%20pa.pdf" rel="noopener">API 609</a>, which covers double flanged, lug and wafer butterfly valves in two categories. Category A valves carry a manufacturer&apos;s rated cold working pressure and usually have a concentric disc and seat. Category B valves are rated to an ASME class and its pressure-temperature limits and have an offset seat. API notes that a Category B valve may have a seat rating lower than its body rating, so the RFQ should ask for both. Where a European specification applies, <a className={l} href="https://knowledge.bsigroup.com/products/industrial-valves-metallic-butterfly-valves-5" rel="noopener">EN 593</a> sets minimum requirements for metallic butterfly valves across PN and Class ratings and end types. Name the standard and the edition your specification calls for; scope tables, sizes and ratings differ between editions, so do not copy limits from an older catalogue.</p>
      <h2 id="design" className={h}>Concentric, double offset or triple offset?</h2>
      <p className={p}>The disc and seat geometry decides how the valve seals, which seat materials are possible and what it costs. Describe the design you need rather than only the duty, or ask bidders to state the design they offer in the same column so the offers can be compared.</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Design</th><th className={th}>Typical seat</th><th className={th}>Ask the bidder to state</th></tr></thead>
          <tbody>
            <tr><td className={td}>Concentric (often API 609 Category A)</td><td className={td}>Resilient liner or seat, often elastomer</td><td className={td}>Liner material and temperature limit, rated cold working pressure, whether the liner also seals the flange faces</td></tr>
            <tr><td className={td}>Double offset (high performance)</td><td className={td}>Soft seat, such as reinforced PTFE, or metal seat</td><td className={td}>Seat rating against body rating, seat material, preferred flow direction and shutoff in each direction</td></tr>
            <tr><td className={td}>Triple offset</td><td className={td}>Metal seat, often with a laminated or solid seal ring</td><td className={td}>Seat and seal ring materials, leakage class claimed, test standard, preferred direction and reverse rating</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>The descriptions above are general; each manufacturer&apos;s data sheet gives the actual seat options and limits for each series.</p>
      <h2 id="body-style" className={h}>Wafer, lug or double flanged?</h2>
      <p className={p}>A wafer valve is clamped between two pipe flanges by through-bolts. A lug valve has threaded or drilled lugs, so it may be able to hold pressure from one side with the other flange removed, but only if the manufacturer rates it for that dead-end service. A double flanged valve bolts to each pipe flange separately. API 609 requires double flanged valves to be ordered as long or short pattern, and the face-to-face dimension follows from that choice. For each tag, give the body style, the face-to-face dimension or pattern, the mating flange standard, class and facing, and the bolting that the valve must suit. If the valve must hold pressure with downstream piping removed, say so and ask for the dead-end rating in writing. The <Link className={l} href={postUrl(getPost("check-valve-face-to-face-dimensions-rfq")!)}>face-to-face dimensions guide</Link> explains why a replacement must match the existing gap, and the <Link className={l} href={postUrl(getPost("flanges-gaskets-and-bolting")!)}>flanges, gaskets and bolting guide</Link> covers the joint the valve sits in. Also ask for the disc swing dimension: a butterfly disc projects beyond the body when open, so check it against the bore of adjacent pipe, lined pipe, reducers and check valves.</p>
      <h2 id="rating" className={h}>How should size, rating and service be stated?</h2>
      <p className={p}>Give the size (NPS or DN), the pressure class or PN, the design pressure and temperature and the maximum differential pressure the valve must close against. For Category B and other class-rated valves, the <Link className={l} href={postUrl(getPost("asme-b16-34-valve-pressure-class-material-group-rfq-guide")!)}>ASME B16.34 guide</Link> explains how the body rating depends on material group and temperature. Describe the fluid, any solids or slurry, cycling frequency, and whether the valve isolates, throttles or does both. A valve that will throttle needs flow and controllability data from the manufacturer; a valve that only isolates needs shutoff evidence. Do not ask one valve to do both without saying so.</p>
      <h2 id="materials" className={h}>Which materials and shutoff details are needed?</h2>
      <p className={p}>Name the body, disc, shaft, seat or liner, seal ring and packing materials, plus the bolting. For sour service, state the requirement and ask for compliance for each wetted part, as in the <Link className={l} href={postUrl(getPost("nace-mr0175-iso-15156-sour-service-buyers-guide")!)}>NACE MR0175 / ISO 15156 guide</Link>. Then state the shutoff required: in which direction or directions, at what differential pressure, and to which leakage acceptance. If fire-safe design or low fugitive emissions are project requirements, name the test standard and ask whether the bidder offers a type test certificate or a production test, as the <Link className={l} href={postUrl(getPost("iso-15848-fugitive-emissions-valve-type-vs-production-tests")!)}>ISO 15848 guide</Link> explains.</p>
      <h2 id="operator" className={h}>What should be said about the operator?</h2>
      <p className={p}>State lever, gearbox or actuator for each tag. For a lever, ask for the number of positions and any locking device. For a gearbox, ask for the handwheel position and turns to operate. For an actuator, give the air supply or electrical supply, fail action, accessories and hazardous-area requirements, and ask the bidder to size the actuator against the valve&apos;s published torque at your maximum differential pressure. The <Link className={l} href={postUrl(getPost("valve-actuator-replacement-rfq-compatibility")!)}>actuator replacement guide</Link> lists the interface data, such as mounting flange and stem drive, that must match on a retrofit.</p>
      <h2 id="records" className={h}>Which tests and records should be requested?</h2>
      <p className={p}>Name the pressure test standard and the tests required on each valve, such as shell, seat in each rated direction and any backseat or high-pressure closure test the standard or specification calls for. The <Link className={l} href={postUrl(getPost("api-598-vs-iso-5208-valve-testing-buyers-guide")!)}>API 598 vs ISO 5208 guide</Link> explains why the acceptance basis matters. Request a test certificate per serial number, material certificates for the pressure-containing parts with the type named under <Link className={l} href={postUrl(getPost("en-10204-material-certificates-explained")!)}>EN 10204</Link>, the general arrangement drawing with face-to-face and disc swing, the torque data, and the body marking (standard, size, class, material, flow direction where one is preferred).</p>
      <h2 id="comparing" className={h}>How should you compare butterfly valve quotations?</h2>
      <p className={p}>Put every bid in one table: tag, standard and edition, category, disc design, body style and pattern, size, class, seat rating, dead-end rating, face-to-face, disc swing, body, disc, shaft and seat materials, shutoff and leakage class in each direction, operator, tests, certificates, delivery and validity. A lower price may reflect a concentric valve offered against a double offset requirement, a seat rated below the body, no dead-end rating, or missing tests. Issue clarifications to all bidders at the same time, as described in the <Link className={l} href={postUrl(getPost("equipment-rfq-revision-control-bid-clarifications")!)}>RFQ revision control guide</Link>.</p>
      <p className={p}>To send an enquiry, see the Oillinko <Link className={l} href="/oil-and-gas/equipment/valves/butterfly-and-check-valves">butterfly and check valves</Link> catalogue section, or start from the <Link className={l} href="/">Oillinko catalogue</Link>. Enquiries are reviewed and routed manually; suitability, availability, manufacturing origin, conformity and commercial terms are confirmed for each request. This guide does not show that Oillinko or any listed company supplies a particular valve. Confirm every rating and limit against the standard edition your specification names and the manufacturer&apos;s quoted data sheet.</p>
    </Prose>
    <RelatedPosts post={post}/>
    <JsonLd data={[articleJsonLd(post), breadcrumbJsonLd(post)]}/>
    <CtaBand/>
  </>;
}
