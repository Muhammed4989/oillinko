import Link from "next/link";
import Image from "@/components/SiteImage";
import { CtaBand } from "@/components/ui";
import { BlogPostHeader, JsonLd, Prose, RelatedPosts, articleJsonLd, breadcrumbJsonLd } from "@/components/BlogChrome";
import { getPost, postUrl } from "@/lib/blog";

const post = getPost("forged-fitting-branch-outlet-rfq-asme-b16-11-mss-sp-97-run-size-class-schedule-records")!;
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
      <p className={p}>A forged fitting RFQ should state the fitting type, size, end connection, class, material grade and ASME B16.11 edition. A branch outlet (&quot;olet&quot;) RFQ needs more: the run pipe size and wall, the branch pipe size and its schedule or class, the outlet style, the material, MSS SP-97 and its edition, and the piping design code. &quot;2 inch olet, 3000&quot; is not enough, because it does not say which run pipe the fitting must sit on or whether the outlet is socket-weld or threaded.</p>
      <p className={p}>This guide is for buyers and maintenance teams ordering small-bore elbows, tees, couplings and plugs, and the reinforced outlets used for vents, drains, instrument takeoffs and process branches. It helps you write a comparable enquiry. Whether a branch should be an olet, a tee or a pad-reinforced connection, and what wall it needs, is decided by the piping engineer.</p>
      <figure className="mt-8">
        <Image src={post.image} width={1200} height={675} sizes="(max-width: 768px) 100vw, 768px" className="h-auto w-full rounded-xl border border-line" alt="Diagram showing six parts of a forged fitting and branch outlet RFQ: type and standard, run pipe, branch, class or schedule, material and code, and records."/>
        <figcaption className="mt-3 text-sm text-muted">Six parts of a forged fitting or branch outlet enquiry. The run pipe data apply to branch outlets only.</figcaption>
      </figure>
      <h2 id="standards" className={h}>ASME B16.11 or MSS SP-97: which standard applies?</h2>
      <p className={p}>They cover different products, so a mixed list needs both. Name the standard on each line instead of once in the header.</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Question</th><th className={th}>ASME B16.11</th><th className={th}>MSS SP-97</th></tr></thead>
          <tbody>
            <tr><td className={td}>Product</td><td className={td}>Forged fittings: elbows, tees, crosses, couplings, bosses, caps, plugs and bushings</td><td className={td}>Integrally reinforced forged branch outlet fittings at 90° and 45°</td></tr>
            <tr><td className={td}>Ends</td><td className={td}>Socket-welding or threaded</td><td className={td}>Butt-welding, socket-welding or threaded outlet, welded to the run pipe</td></tr>
            <tr><td className={td}>How it is designated</td><td className={td}>Class 2000, 3000 and 6000 threaded; Class 3000, 6000 and 9000 socket-weld</td><td className={td}>Run size by branch size, with the branch schedule or class</td></tr>
            <tr><td className={td}>Edition listed on 22 December 2026</td><td className={td}>2021</td><td className={td}>2025, replacing 2019</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>The classes come from the <a className={l} href="https://www.asme.org/codes-standards/find-codes-standards/b16-11-forged-fittings-socket-welding-threaded" rel="noopener">ASME B16.11 product page</a>, and the fitting types from the <a className={l} href="https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf" rel="noopener">published contents of the 2021 edition</a>. The SP-97 scope is quoted in the <a className={l} href="https://store.accuristech.com/standards/mss-sp-97-2025?product_id=2932051" rel="noopener">MSS SP-97-2025 store listing</a>. Factory-made butt-welding elbows, tees and reducers belong to a third standard, covered in the <Link className={l} href={postUrl(getPost("butt-weld-fitting-rfq-asme-b16-9-schedule-wall-thickness-end-prep")!)}>ASME B16.9 butt-weld fitting guide</Link>.</p>
      <h2 id="class" className={h}>Does Class 3000 mean a 3,000 psi rating?</h2>
      <p className={p}>No. The class is a designation, not the allowable pressure of your line. The contents of B16.11-2021 list a table correlating fitting class with pipe schedule or wall designation &quot;for calculation of ratings&quot;, so the rating is worked out through the matching pipe, its material and the design temperature. Give the bidder the class from your piping class sheet, together with the pipe schedule it was chosen for. Do not ask a bidder to pick the class from an operating pressure alone.</p>
      <p className={p}>Keep the end connection next to the class. Class 2000 is listed for threaded ends only and Class 9000 for socket-weld ends only, so &quot;Class 9000 threaded&quot; or &quot;Class 2000 socket-weld&quot; is a sign that a line was copied wrongly. For threaded ends, name the thread as well; the <Link className={l} href={postUrl(getPost("npt-bspt-bspp-threaded-fitting-buyers-guide")!)}>NPT, BSPT and BSPP guide</Link> explains why size alone does not identify it.</p>
      <h2 id="run-pipe" className={h}>Why does a branch outlet need the run pipe size?</h2>
      <p className={p}>The base of the fitting is shaped to the curve of the run pipe, so the same 2 inch outlet is a different part on a 4 inch and a 24 inch header. Makers reduce the number of parts by letting one fitting cover a range of run sizes. The <a className={l} href="https://cad.bonneyforge.com/Asset/BC.pdf" rel="noopener">Bonney Forge branch connection catalogue</a> calls these run size consolidations and says SP-97 allows gaps of 1/16 inch at the skirt and crotch of the fitting.</p>
      <p className={p}>For the buyer this means two things. Always write the actual run size, even if the fitting will be marked with a range. And if a bidder offers a consolidated fitting, ask for the marked range and check that your run size falls inside it. Ranges differ between makers, outlet sizes and classes, so a range from one catalogue should not be used to approve another maker&apos;s part. If the outlet goes on an elbow, a cap or a flat surface, say so; those are separate products.</p>
      <h2 id="schedules" className={h}>What if the run and branch schedules are different?</h2>
      <p className={p}>State both and flag the line. According to the 2025 listing, conventional SP-97 fittings are intended for these run by branch combinations unless the manufacturer specifies otherwise:</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Outlet</th><th className={th}>Run pipe x branch</th></tr></thead>
          <tbody>
            <tr><td className={td}>Butt-weld</td><td className={td}>STD x STD, XS x XS, SCH 160 x SCH 160, XXS x XXS</td></tr>
            <tr><td className={td}>Socket-weld or threaded</td><td className={td}>XS x Class 3000, SCH 160 x Class 6000, XXS x Class 9000</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>Anything else, such as an XS branch on a standard-weight header, is a mixed-schedule fitting. The listing says these are unique to the design of each system, that dimensions must be agreed between purchaser and manufacturer, and that the fitting must be marked &quot;SP97SPLD&quot;. The <a className={l} href="https://standards.globalspec.com/std/13310780/mss-sp-97" rel="noopener">2019 edition&apos;s published scope</a> instead placed mixed-schedule fittings outside the standard, so an RFQ that cites the old edition can lead to a different answer. Ask bidders which edition they work to and what they will mark on the part.</p>
      <h2 id="design-code" className={h}>Why should the RFQ name the piping code?</h2>
      <p className={p}>Because reinforcement of the branch opening is a piping code requirement. The same manufacturer&apos;s catalogue uses its standard description for MSS SP-97 fittings under ASME B31.1, B31.3 and Section III, but asks for a special description, with design factors and location class, for codes it lists as not recognising SP-97, including B31.4 and B31.8 pipelines. That is one maker&apos;s ordering practice, not a code interpretation. It does show why a pipeline branch should not be ordered as if it were plant piping. Give the code, edition, design pressure, design temperature and corrosion allowance, and ask whether a reinforcement calculation or proof test report is available for the fitting offered.</p>
      <h2 id="names" className={h}>Are Weldolet and Sockolet generic names?</h2>
      <p className={p}>They are widely used as if they were, but the catalogue above marks Weldolet, Sockolet, Thredolet, Latrolet and Elbolet as registered trademarks. If equivalents are acceptable, describe the product instead: &quot;butt-weld branch outlet, 90°, MSS SP-97&quot;, &quot;socket-weld branch outlet&quot;, &quot;threaded branch outlet&quot;, &quot;45° lateral outlet&quot; or &quot;outlet for long-radius elbow&quot;. If your approved vendor list requires a particular make, state that openly so every bidder is quoting under the same rule.</p>
      <h2 id="lines" className={h}>What does a complete RFQ line look like?</h2>
      <ul className={ul}>
        <li><strong>Forged fitting:</strong> quantity; 90° elbow; NPS 1; socket-weld; Class 3000; ASTM A105; ASME B16.11, edition; for SCH 80 pipe.</li>
        <li><strong>Reducing tee:</strong> the same data, with the run and outlet sizes given in the order B16.11 uses, or a marked sketch.</li>
        <li><strong>Branch outlet:</strong> quantity; butt-weld outlet, 90°; run NPS 12 STD; branch NPS 2 STD; ASTM A105; MSS SP-97, edition; ASME B31.3.</li>
        <li><strong>Material:</strong> the full specification and grade, matched to the run and branch pipe. The catalogue cited here lists A105, A350 LF2 and A182 F316/316L among its order examples. State any heat treatment, impact test, hardness or sour service requirement; see the <Link className={l} href={postUrl(getPost("nace-mr0175-iso-15156-sour-service-buyers-guide")!)}>NACE MR0175 / ISO 15156 guide</Link>.</li>
        <li><strong>Finish and packing:</strong> coating or galvanising if required, thread and bevel protection, and separate bags or boxes by size, class and grade.</li>
      </ul>
      <p className={p}>These lines are examples of format, not selections for a service.</p>
      <h2 id="records" className={h}>Which records and receiving checks matter?</h2>
      <ul className={ul}>
        <li>Material certificates that match the heat code on the part. The <Link className={l} href={postUrl(getPost("en-10204-material-certificates-explained")!)}>EN 10204 guide</Link> explains certificate types, and the <Link className={l} href={postUrl(getPost("heat-number-traceability-mill-certificates")!)}>heat number guide</Link> shows how to follow the link.</li>
        <li>Marking: maker, material, size, class or schedule, standard and, for outlets, the run size or range. Both standards have marking sections, so check the parts against the edition ordered.</li>
        <li>A sample check of dimensions and of the outlet base against the actual run pipe before the whole lot goes to the shop.</li>
        <li>For alloy or stainless grades, identification tests as described in the <Link className={l} href={postUrl(getPost("positive-material-identification-xrf-oes-buyers-guide")!)}>PMI guide</Link>.</li>
        <li>The SP-97 listing describes attachment to the run by a full penetration weld. Cover that weld and its examination in the fabrication scope, using the <Link className={l} href={postUrl(getPost("wps-pqr-welder-qualifications-fabrication-rfq-checklist")!)}>WPS, PQR and welder checklist</Link>.</li>
      </ul>
      <h2 id="compare" className={h}>How should you compare offers?</h2>
      <p className={p}>Use one row per line item with columns for standard and edition, type, run size and marked range, run and branch schedule, class, material, make, manufacturing origin, certificate type, delivery and validity. Treat a missing run size, a changed class or a mixed-schedule line quoted as standard as an open question, not a saving. Ask for every deviation in writing.</p>
      <p className={p}>To send a list, use the Oillinko <Link className={l} href="/oil-and-gas/equipment/flanges-fittings-bolting/forged-and-branch-fittings">forged and branch fittings</Link> section, see <Link className={l} href="/oil-and-gas/equipment/flanges-fittings-bolting/elbows-tees-and-reducers">elbows, tees and reducers</Link> for butt-weld items, or start from the <Link className={l} href="/">Oillinko catalogue</Link>. Enquiries are reviewed and routed manually; suitability, availability, manufacturing origin, conformity and commercial terms are confirmed for each request. This guide does not show that Oillinko or any company named here supplies a particular fitting. Product pages, listings and the catalogue were read on 22 December 2026. The full texts of ASME B16.11 and MSS SP-97 were not reviewed, so confirm requirements against the editions your project applies.</p>
    </Prose>
    <RelatedPosts post={post}/>
    <JsonLd data={[articleJsonLd(post), breadcrumbJsonLd(post)]}/>
    <CtaBand/>
  </>;
}
