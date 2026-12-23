import Link from "next/link";
import Image from "@/components/SiteImage";
import { CtaBand } from "@/components/ui";
import { BlogPostHeader, JsonLd, Prose, RelatedPosts, articleJsonLd, breadcrumbJsonLd } from "@/components/BlogChrome";
import { getPost, postUrl } from "@/lib/blog";

const post = getPost("instrument-tubing-rfq-astm-a269-od-wall-hardness-compression-fittings-records")!;
const p = "mt-4 text-sm leading-relaxed text-muted sm:text-base";
const h = "mt-12 text-xl font-bold";
const l = "text-accent underline underline-offset-4";
const th = "border border-line px-3 py-2 text-left font-semibold";
const td = "border border-line px-3 py-2 align-top";
const ul = "mt-4 list-disc space-y-2 pl-6 text-sm leading-relaxed text-muted sm:text-base";
const tubingData = "https://www.swagelok.com/downloads/webcatalogs/en/ms-01-107.pdf";
const handbook = "https://www.offshorenorge.no/contentassets/103bce01eb4b445da85ff042df068c7b/handbook-fittings-and-small-bore-tubing-systems---english.pdf";

export default function Article() {
  return <>
    <BlogPostHeader post={post}/>
    <Prose post={post}>
      <p className={p}>An instrument tubing RFQ should state the exact outside diameter, the wall thickness, inch or metric series, material grade, tubing standard and edition, seamless or welded construction, maximum hardness, outside diameter tolerance, length and certificate. If the tube will be used with compression fittings, add the fitting make and series, because the fitting maker sets limits on tube hardness and wall. &quot;1/2 inch SS316 tube&quot; leaves most of this open, including whether the tube is suitable for gas service.</p>
      <p className={p}>This guide is for buyers and maintenance teams ordering straight or coiled tube for impulse lines, sample lines, air supply, hydraulic control and chemical injection. It helps you write a comparable enquiry. Material selection, pressure design and installation remain with the responsible engineer. Tubes for shell and tube exchangers are a different purchase, covered in the <Link className={l} href={postUrl(getPost("replacement-heat-exchanger-tube-bundles-rfq")!)}>tube bundle guide</Link>.</p>
      <figure className="mt-8">
        <Image src={post.image} width={1200} height={675} sizes="(max-width: 768px) 100vw, 768px" className="h-auto w-full rounded-xl border border-line" alt="Diagram showing six parts of an instrument tubing RFQ: outside diameter and series, wall thickness, material and standard, hardness and tolerance, fitting system, and records."/>
        <figcaption className="mt-3 text-sm text-muted">Six parts of an instrument tubing enquiry. The fitting system decides several of the tube limits.</figcaption>
      </figure>
      <h2 id="tube-or-pipe" className={h}>Is 1 inch tube the same as 1 inch pipe?</h2>
      <p className={p}>No. Tube is ordered by its actual outside diameter, while pipe uses a nominal size. The <a className={l} href={handbook} rel="noopener">Offshore Norge handbook on fittings and small bore tubing</a> gives the example directly: 1 inch tubing measures 25.4 mm outside, and 1 inch piping measures 33.4 mm. Write &quot;OD&quot; after every tube size and give the wall as a dimension. A pipe schedule does not belong on a tube line.</p>
      <h2 id="inch-metric" className={h}>Can inch and metric tube be mixed?</h2>
      <p className={p}>No. Several sizes are close enough to be confused in a store or a quotation, but they are not the same part. The same handbook says never to mix imperial and metric components.</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead><tr><th className={th}>Inch OD</th><th className={th}>Actual size</th><th className={th}>Nearest metric OD</th><th className={th}>Difference</th></tr></thead>
          <tbody>
            <tr><td className={td}>1/4 in</td><td className={td}>6.35 mm</td><td className={td}>6 mm</td><td className={td}>0.35 mm</td></tr>
            <tr><td className={td}>3/8 in</td><td className={td}>9.53 mm</td><td className={td}>10 mm</td><td className={td}>0.47 mm</td></tr>
            <tr><td className={td}>1/2 in</td><td className={td}>12.70 mm</td><td className={td}>12 mm</td><td className={td}>0.70 mm</td></tr>
            <tr><td className={td}>5/8 in</td><td className={td}>15.88 mm</td><td className={td}>16 mm</td><td className={td}>0.12 mm</td></tr>
            <tr><td className={td}>1 in</td><td className={td}>25.40 mm</td><td className={td}>25 mm</td><td className={td}>0.40 mm</td></tr>
          </tbody>
        </table>
      </div>
      <p className={p}>If a site uses both series, put them on separate lines, and ask for separate bundles and labels. For a replacement, measure the installed tube and read the fitting marking instead of converting a rounded size from an old list.</p>
      <h2 id="wall" className={h}>How do you state the wall thickness and pressure?</h2>
      <p className={p}>Give the wall from your piping or instrument specification, then the design pressure, design temperature and fluid as a check. Do not ask the bidder to choose the wall from the pressure alone. Published tables help you see what is at stake. In the <a className={l} href={tubingData} rel="noopener">Swagelok Tubing Data catalogue</a>, 1/2 inch seamless stainless tube to ASTM A269 is listed at 2,600 psig with a 0.035 inch wall, 3,700 psig with 0.049 inch and 5,100 psig with 0.065 inch, for -20 to 100 °F. These are one maker&apos;s suggested values calculated from ASME B31.3 equations. The catalogue says they are for reference, not for design, and include no allowance for corrosion, erosion, welding or bending.</p>
      <p className={p}>Three details change the answer:</p>
      <ul className={ul}>
        <li><strong>Gas service.</strong> The catalogue recommends heavier walls for gas, because a thicker tube lets the ferrules seal over small surface marks. Swagelok&apos;s <a className={l} href="https://www.swagelok.com/downloads/webcatalogs/en/ms-01-181.pdf" rel="noopener">seamless tubing catalogue</a> marks its 1/2 inch x 0.035 inch tube as not recommended with its fittings in gas service. State &quot;gas&quot; or &quot;liquid&quot; on the line.</li>
        <li><strong>Welded tube.</strong> For welded and drawn tube, the pressure is multiplied by 0.85 for double-welded and 0.80 for single-welded tubing. A welded offer against a seamless request is a deviation, not an equal.</li>
        <li><strong>Threads.</strong> Offshore Norge notes that where threaded fittings are used, the threads are usually the weakest link. The system rating can be lower than the tube rating. The <Link className={l} href={postUrl(getPost("npt-bspt-bspp-threaded-fitting-buyers-guide")!)}>NPT, BSPT and BSPP guide</Link> covers how to name the thread.</li>
      </ul>
      <h2 id="hardness" className={h}>Why do hardness and OD tolerance matter with compression fittings?</h2>
      <p className={p}>The ferrules must grip and seal on the tube surface, so the tube has to be softer than the fitting. For its stainless fittings, the Swagelok catalogue asks for fully annealed tube to ASTM A269 and A213 or equivalent, with hardness not above 90 HRB or 200 HV, free of scratches and suitable for bending. Other makers publish their own figures: the <a className={l} href="https://www.fitokgroup.com/tmp/file/Instrumentation_Tubing_EN.pdf" rel="noopener">FITOK tubing data</a> lists 80 HRB maximum for its 316/316L tube. Use the limit of the fitting you will install, and write it as a maximum on the RFQ.</p>
      <p className={p}>Roundness matters too. The Swagelok catalogue warns that some austenitic tube has an allowable ovality of double the OD tolerance and may not fit its fittings. Tolerances also differ between mills: <a className={l} href="https://www.alleima.com/siteassets/images/tube--pipe/hi-2026-one-pager.pdf" rel="noopener">Alleima</a> compares ±0.13 mm for ASTM A269 tube with ±0.08 mm for its own. Ask each bidder to state the OD tolerance, ovality and wall tolerance offered instead of accepting &quot;as per standard&quot;.</p>
      <h2 id="standard-grade" className={h}>Which standard and grade should the RFQ name?</h2>
      <p className={p}>For general austenitic stainless tubing the usual reference is ASTM A269/A269M, titled &quot;Seamless and Welded Austenitic Stainless Steel Tubing for General Service&quot;. The <a className={l} href="https://store.astm.org/a0269_a0269m-25.html" rel="noopener">ASTM store</a> listed the 2025 edition as active on 23 December 2026. Because the title covers both constructions, &quot;ASTM A269&quot; alone does not make an order seamless. Write the word.</p>
      <p className={p}>Give the full grade, such as 316/316L dual certified with its UNS numbers, and any project limit beyond the standard, for example a minimum molybdenum content. Sour service needs its own requirement, as the <Link className={l} href={postUrl(getPost("nace-mr0175-iso-15156-sour-service-buyers-guide")!)}>NACE MR0175 / ISO 15156 guide</Link> explains.</p>
      <h2 id="offshore" className={h}>Is 316 tube suitable for an offshore or coastal site?</h2>
      <p className={p}>That is an engineering decision, but the buyer should raise the question. An <a className={l} href="https://www.offshore-mag.com/equipment-engineering/article/16761447/pitting-and-crevice-corrosion-of-offshore-stainless-steel-tubing" rel="noopener">Offshore magazine article on tubing corrosion</a> describes pitting and crevice attack on platforms and points to tight gaps at tube supports and clamps as the greatest danger. Tell bidders about salt exposure, washdown, the clamp type and any jacket or insulation. If the specification calls for 6Mo, alloy 825 or super duplex 2507, order the fittings for that tube at the same time.</p>
      <h2 id="fittings" className={h}>Can you mix tube and fittings from different makers?</h2>
      <p className={p}>Two questions are often confused here. Tube from one mill may be used with another maker&apos;s fittings if it meets the fitting maker&apos;s limits. Mixing the parts of the fitting itself is different: the handbook says never to mix components from different brands, and the <a className={l} href="https://www.swagelok.com/downloads/webcatalogs/en/ms-01-140.pdf" rel="noopener">Swagelok fitting catalogue</a> recommends no interchange of its components with those of other manufacturers.</p>
      <p className={p}>The combination of tube and fitting still needs checking. The handbook says ferrules in 316 fittings cannot be installed on 2507 tube, because that tube is much harder. An industry <a className={l} href="https://scis-assets.lon1.digitaloceanspaces.com/Safety-Alert-Small-bore-tubing-connection-failure.pdf" rel="noopener">safety alert</a> describes 12 x 2 mm 6Mo tube used with a fitting that was not a recommended combination and was not correctly assembled. The tube parted and released more than 200 kg of gas at 200 barg. Ask the fitting supplier to confirm the tube material, OD, wall and hardness in writing. For the valve end, see the <Link className={l} href={postUrl(getPost("instrument-valve-manifold-rfq-2-3-5-valve-iec-61518-connections-rating-records")!)}>instrument manifold guide</Link>.</p>
      <h2 id="lines" className={h}>What does a complete RFQ line look like?</h2>
      <ul className={ul}>
        <li><strong>Tube:</strong> total metres; 12 mm OD x 1.5 mm wall; seamless; 316/316L; ASTM A269, edition; fully annealed; hardness limit from the named fitting maker; OD, ovality and wall tolerance to be stated.</li>
        <li><strong>Supply form:</strong> straight lengths of 6 m, or coil with minimum continuous length and coil diameter; random or fixed lengths; permitted number of short pieces.</li>
        <li><strong>Duty:</strong> fluid, gas or liquid, design pressure and temperature, indoor, coastal or offshore location, sour service if it applies.</li>
        <li><strong>Fittings:</strong> make, series, material, quantity and type, listed on their own lines.</li>
        <li><strong>Finish and packing:</strong> surface finish, cleaning level (oxygen service must be stated), capped ends, and boxes or crates that prevent scratching and bending.</li>
      </ul>
      <p className={p}>The dimensions show the format only and are not a selection for any service.</p>
      <h2 id="records" className={h}>Which records and receiving checks matter?</h2>
      <ul className={ul}>
        <li>An inspection certificate showing heat number, chemistry, mechanical properties, hardness and the pressure or non-destructive test carried out. The <Link className={l} href={postUrl(getPost("en-10204-material-certificates-explained")!)}>EN 10204 guide</Link> explains the certificate types.</li>
        <li>Marking on the tube: size, wall, material, standard and heat number, matched to the certificate as in the <Link className={l} href={postUrl(getPost("heat-number-traceability-mill-certificates")!)}>heat number guide</Link>. Agree how cut pieces will keep their identity.</li>
        <li>Sample measurements of OD, ovality and wall, and a look for scratches, dents, flat spots and open ends. The handbook warns against forcing oval tube into a fitting.</li>
        <li>For higher alloys, an identification check as described in the <Link className={l} href={postUrl(getPost("positive-material-identification-xrf-oes-buyers-guide")!)}>PMI guide</Link>, because grades look alike once unpacked.</li>
      </ul>
      <h2 id="compare" className={h}>How should you compare offers?</h2>
      <p className={p}>Compare price per metre only after the rows match on OD, wall, construction, grade, standard and edition, hardness, tolerance, supply form, mill, manufacturing origin, certificate type and delivery. Watch for total length quoted in feet against metres, a welded tube offered as &quot;A269&quot;, and a missing hardness value. Treat each as an open question and get the answer in writing.</p>
      <p className={p}>To send a list, use the Oillinko <Link className={l} href="/oil-and-gas/equipment/pipe-tubing/instrument-and-heat-exchanger-tubing">instrument and heat-exchanger tubing</Link> section, see <Link className={l} href="/oil-and-gas/equipment/valves/needle-valves-and-instrument-manifolds">needle valves and instrument manifolds</Link> for the valve end, or start from the <Link className={l} href="/">Oillinko catalogue</Link>. Enquiries are reviewed and routed manually; suitability, availability, manufacturing origin, conformity and commercial terms are confirmed for each request. This guide does not show that Oillinko or any company named here supplies a particular tube or fitting. Sources were read on 23 December 2026. The full text of ASTM A269 was not reviewed, and catalogue values can change, so confirm them against the edition and fitting system your project uses.</p>
    </Prose>
    <RelatedPosts post={post}/>
    <JsonLd data={[articleJsonLd(post), breadcrumbJsonLd(post)]}/>
    <CtaBand/>
  </>;
}
