import Link from "next/link";
import Image from "@/components/SiteImage";
import { CtaBand } from "@/components/ui";
import { BlogPostHeader, JsonLd, Prose, RelatedPosts, articleJsonLd, breadcrumbJsonLd } from "@/components/BlogChrome";
import { getPost, postUrl } from "@/lib/blog";

const post = getPost("process-pipe-rfq-astm-a106-a53-a333-a312-grade-schedule-wall-testing-records")!;
const p = "mt-4 text-sm leading-relaxed text-muted sm:text-base";
const h = "mt-12 text-xl font-bold";
const l = "text-accent underline underline-offset-4";
const th = "border border-line px-3 py-2 text-left font-semibold";
const td = "border border-line px-3 py-2 align-top";
const ul = "mt-4 list-disc space-y-2 pl-6 text-sm leading-relaxed text-muted sm:text-base";
const a106 = "https://store.astm.org/a0106_a0106m-26.html";
const a53 = "https://store.astm.org/a0053_a0053m-24.html";
const a333 = "https://store.astm.org/a0333_a0333m-24.html";
const a312 = "https://store.astm.org/a0312_a0312m-25.html";
const b3610 = "https://www.asme.org/codes-standards/find-codes-standards/b36-10m-welded-seamless-wrought-steel-pipe";
const mill = "https://www.ussteel.com/customers/products/tubular/standard-and-line-pipe";
const sizes = "https://projects.arcelormittal.com/media/k3vng5nz/arcelormittal-tubular-products-jubail-technical-information.pdf";
const lowTemp = "https://www.fedsteel.com/?p=987901";

export default function Article() {
  return <>
    <BlogPostHeader post={post}/>
    <Prose post={post}>
      <p className={p}>A process pipe RFQ should state the ASTM specification with its edition, the grade, seamless or welded manufacture, the size, the wall in millimetres as well as the schedule, the length and ends, the pressure test or nondestructive test, any supplementary requirements, and the certificate. &quot;6-inch Schedule 40 carbon steel pipe&quot; leaves most of that open. Bidders can answer it with A53, A106 or A333 pipe, and those are different products.</p>
      <p className={p}>This guide is for buyers of plant piping in carbon and stainless steel. It covers ASTM A106, A53, A333 and A312. Cross-country pipelines are usually bought to API 5L, which has its own <Link className={l} href={postUrl(getPost("api-5l-line-pipe-rfq-grade-psl-dimensions-records")!)}>line pipe RFQ guide</Link>. Your piping engineer selects the material and wall. The job of the RFQ is to carry that decision to every bidder without gaps.</p>
      <figure className="mt-8">
        <Image src={post.image} width={1200} height={675} sizes="(max-width: 768px) 100vw, 768px" className="h-auto w-full rounded-xl border border-line" alt="Diagram showing six parts of a process pipe RFQ: specification, grade and route, size and wall, length and ends, tests, and records."/>
        <figcaption className="mt-3 text-sm text-muted">Six parts of a process pipe enquiry. Each one can change the price and the pipe you receive.</figcaption>
      </figure>
      <h2 id="which-specification" className={h}>What is the difference between ASTM A106, A53, A333 and A312?</h2>
      <p className={p}>The published scopes separate them by service and by manufacturing route.</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Specification</th><th className={th}>Published scope</th><th className={th}>Route</th><th className={th}>State in the RFQ</th></tr></thead>
          <tbody>
            <tr><td className={td}><a className={l} href={a106} rel="noopener">A106/A106M-26</a></td><td className={td}>Carbon steel pipe for high-temperature service, NPS 1/8 to 48</td><td className={td}>Seamless only</td><td className={td}>Grade, supplementary tests</td></tr>
            <tr><td className={td}><a className={l} href={a53} rel="noopener">A53/A53M-24</a></td><td className={td}>Black and galvanized pipe for mechanical and pressure uses, also ordinary steam, water, gas and air lines, NPS 1/8 to 26</td><td className={td}>Type S seamless, Type E electric-resistance-welded, Type F furnace-butt-welded</td><td className={td}>Type and grade, black or galvanized</td></tr>
            <tr><td className={td}><a className={l} href={a333} rel="noopener">A333/A333M-24</a></td><td className={td}>Carbon and alloy steel pipe for low temperatures and other uses that need notch toughness</td><td className={td}>Seamless or welded</td><td className={td}>Grade, route, impact test temperature</td></tr>
            <tr><td className={td}><a className={l} href={a312} rel="noopener">A312/A312M-25</a></td><td className={td}>Austenitic stainless pipe for high-temperature and general corrosive service</td><td className={td}>Seamless, straight-seam welded, or heavily cold worked welded</td><td className={td}>Grade, including any H grade, and route</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>These were the active editions on the ASTM site on 27 December 2026. A project may be tied to an earlier one, so write the edition your piping code or specification accepts.</p>
      <h2 id="a106-or-a53" className={h}>Can a bidder offer A53 instead of A106?</h2>
      <p className={p}>Only if your engineer accepts it. A53 Grade B can be seamless or welded. A106 is always seamless. An offer of &quot;A53 Grade B&quot; without the type letter therefore does not tell you whether the pipe has a weld seam. A53 also says Type F pipe is not intended for flanging, and that Type E may be supplied cold expanded or not, at the manufacturer&apos;s option.</p>
      <p className={p}>Pipe is often certified to several specifications at once. One <a className={l} href={mill} rel="noopener">mill&apos;s product page</a> lists a triple stencil of A53 Grade B, A106 Grade B and API 5L Grade B as a common combination. This can widen the choice of stock. It is useful only when the certificate for the offered heat names your specification, grade and edition and shows the results that specification requires. An A53 certificate does not become an A106 certificate because the chemistry looks similar.</p>
      <h2 id="wall" className={h}>Why should the wall be written in millimetres?</h2>
      <p className={p}>Schedule numbers and the weight classes STD, XS and XXS are two naming systems. They match on some sizes and separate on others. These figures come from a <a className={l} href={sizes} rel="noopener">mill size table</a> for seamless process pipe.</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Size</th><th className={th}>Outside diameter</th><th className={th}>STD</th><th className={th}>Sch 40</th><th className={th}>XS</th><th className={th}>Sch 80</th></tr></thead>
          <tbody>
            <tr><td className={td}>NPS 8</td><td className={td}>219.1 mm</td><td className={td}>8.18 mm</td><td className={td}>8.18 mm</td><td className={td}>12.70 mm</td><td className={td}>12.70 mm</td></tr>
            <tr><td className={td}>NPS 10</td><td className={td}>273.1 mm</td><td className={td}>9.27 mm</td><td className={td}>9.27 mm</td><td className={td}>12.70 mm</td><td className={td}>15.09 mm</td></tr>
            <tr><td className={td}>NPS 12</td><td className={td}>323.9 mm</td><td className={td}>9.53 mm</td><td className={td}>10.31 mm</td><td className={td}>12.70 mm</td><td className={td}>17.48 mm</td></tr>
            <tr><td className={td}>NPS 14</td><td className={td}>355.6 mm</td><td className={td}>9.53 mm</td><td className={td}>11.13 mm</td><td className={td}>12.70 mm</td><td className={td}>19.05 mm</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>On NPS 12, a bidder who reads &quot;Sch 80&quot; as &quot;XS&quot; offers 12.70 mm where 17.48 mm was needed. Writing both the schedule and the millimetres exposes that mistake at once. The dimensions of carbon steel pipe are standardized in <a className={l} href={b3610} rel="noopener">ASME B36.10M</a>. A312 refers to ASME B36.19 for stainless pipe, where schedules may carry an S suffix, so copy the suffix exactly.</p>
      <p className={p}>The listed wall is nominal. A53 notes that the actual wall may be over or under it. If your calculation needs a minimum wall, give that minimum as a separate purchase requirement and ask bidders to confirm it.</p>
      <h2 id="low-temperature" className={h}>When does the enquiry need A333?</h2>
      <p className={p}>When the engineer requires proven toughness at a low temperature. This can come from the process fluid, a cold climate, or cooling during rapid depressurizing. One <a className={l} href={lowTemp} rel="noopener">distributor&apos;s summary of A333</a> lists a minimum impact test temperature of -45 °C (-50 °F) for Grades 1 and 6. Give your own required temperature and energy values instead of relying on the grade name alone.</p>
      <p className={p}>A333 warns that heavier walls reduce impact properties, so some sizes may not be available. Check thick items with the mill early. Also match the fittings, flanges and bolts to the same low temperature. The <Link className={l} href={postUrl(getPost("charpy-impact-test-reports-temperature-specimens-acceptance")!)}>Charpy impact report guide</Link> explains how to read the results.</p>
      <h2 id="stainless" className={h}>What changes for stainless pipe to A312?</h2>
      <p className={p}>Name the full grade. A312 describes H grades such as TP304H and TP316H as versions for temperatures where creep and stress rupture matter. TP316, TP316L and TP316H are not free substitutes for one another, although pipe with more than one certified grade is common. Say which grade must appear on the certificate. Then state seamless or welded, because A312 covers both, and add any pickling, surface or corrosion test requirement from your project.</p>
      <h2 id="tests" className={h}>Which tests should you ask the mill to confirm?</h2>
      <p className={p}>Do not assume that every length has been pressure tested. The mill product page cited above says that for A106 the purchaser may specify nondestructive testing in place of the hydrostatic test, or neither. Say which you need, and require any untested pipe to be declared in the quotation. A mill test is also separate from the pressure test of the finished system, described in the <Link className={l} href={postUrl(getPost("hydrostatic-test-reports-boundary-acceptance-traceability")!)}>hydrostatic test report guide</Link>.</p>
      <p className={p}>A106, A53 and A312 all describe their supplementary requirements as optional. They apply only when you order them. For sour service, add the hardness, chemistry and cracking test requirements from your specification; the <Link className={l} href={postUrl(getPost("nace-mr0175-iso-15156-sour-service-buyers-guide")!)}>NACE MR0175 / ISO 15156 guide</Link> gives the background.</p>
      <h2 id="checklist" className={h}>What should each pipe line in the RFQ contain?</h2>
      <ul className={ul}>
        <li><strong>Specification:</strong> ASTM number, edition and grade, plus the ASME SA designation if your code requires it.</li>
        <li><strong>Route:</strong> seamless or welded, with the A53 type letter where it applies.</li>
        <li><strong>Size:</strong> NPS or DN, outside diameter, schedule and wall in millimetres.</li>
        <li><strong>Quantity:</strong> total metres, with the allowed over- or under-delivery.</li>
        <li><strong>Length:</strong> random or fixed, minimum and maximum, and any limit from the container or site.</li>
        <li><strong>Ends and surface:</strong> plain, bevelled or threaded; black, galvanized, oiled or coated; end caps.</li>
        <li><strong>Tests:</strong> hydrostatic or nondestructive, impact, hardness and supplementary requirements by number.</li>
        <li><strong>Records:</strong> certificate type, heat number on each item, test reports and any inspector attendance.</li>
        <li><strong>Origin:</strong> country of manufacture for the pipe, and for the steel if your project restricts it. The <Link className={l} href={postUrl(getPost("country-of-origin-vs-dispatch-equipment-rfq")!)}>origin and dispatch guide</Link> explains the difference.</li>
      </ul>
      <h2 id="mill-or-stock" className={h}>Should you buy from a mill or from stock?</h2>
      <p className={p}>Quantity often decides. The mill document behind the size table above, an undated sheet that cites 2010 and 2011 standard editions, gives a minimum of 25 tonnes per size and 250 tonnes per order, with lengths from 6 to 14.65 m depending on size. At 42.55 kg/m, 25 tonnes of NPS 8 Schedule 40 is about 588 m. Limits vary by mill and may have changed, but a list of 60 m here and 120 m there is normally a stock purchase.</p>
      <p className={p}>For stock, ask for the actual certificates before the order, the year of manufacture, storage condition and photographs of the stencil. Several heats may be needed to fill one line. Ask the seller to list the length offered from each heat, so the paper can be matched to the pipe.</p>
      <h2 id="receiving" className={h}>What should you check when the pipe arrives?</h2>
      <p className={p}>Compare the stencil with the purchase order: specification, grade, size, wall and heat number. Then match each heat to its certificate, using the <Link className={l} href={postUrl(getPost("heat-number-traceability-mill-certificates")!)}>heat number traceability guide</Link>. Measure the outside diameter, the wall at several points and the bevel. Alloy and stainless items may justify a <Link className={l} href={postUrl(getPost("positive-material-identification-xrf-oes-buyers-guide")!)}>PMI check</Link>. When a length is cut, transfer the heat number to the remaining piece before it goes back to storage.</p>
      <h2 id="compare" className={h}>How should you compare process pipe quotations?</h2>
      <p className={p}>Put the required value beside each bidder&apos;s value for specification, type, wall in millimetres, test, certificate, origin, length and delivery point. Convert every price to one basis, either per metre or per tonne, using the same nominal mass. Treat a multi-certified offer as acceptable only after you have seen the certificate. Fittings should follow the pipe wall, as the <Link className={l} href={postUrl(getPost("butt-weld-fitting-rfq-asme-b16-9-schedule-wall-thickness-end-prep")!)}>butt-weld fitting guide</Link> explains.</p>
      <p className={p}>To send a requirement, use the Oillinko <Link className={l} href="/oil-and-gas/equipment/pipe-tubing/process-and-stainless-pipe">process and stainless pipe</Link> section or start from the <Link className={l} href="/">Oillinko catalogue</Link>. Attach the material list and piping class. Enquiries are reviewed and routed manually; availability, manufacturing origin, conformity and commercial terms are confirmed for each request. This guide does not show that Oillinko stocks pipe or is linked to the companies cited here.</p>
      <p className={p}>Sources were read on 27 December 2026. For the ASTM and ASME standards, only the public scope pages were reviewed, not the full texts. Check each requirement in the edition named in your contract.</p>
    </Prose>
    <RelatedPosts post={post}/>
    <JsonLd data={[articleJsonLd(post), breadcrumbJsonLd(post)]}/>
    <CtaBand/>
  </>;
}
