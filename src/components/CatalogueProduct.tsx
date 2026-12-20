import { pageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { catalogueRoot, groupUrl, sectionUrl, typeUrl, type CatalogueGroup, type CatalogueType } from "@/lib/catalogue";
import { productSections, topicOverviews } from "@/lib/catalogue-content";
import { site } from "@/lib/site";
import CatalogueHierarchy from "@/components/CatalogueHierarchy";
import TableOfContents from "@/components/TableOfContents";
import RfqForm from "@/components/RfqForm";
import { rfqOptions } from "@/lib/rfq-options";
import BreadcrumbBar from "@/components/BreadcrumbBar";

export function productMetadata(group:CatalogueGroup,item:CatalogueType):Metadata {
 const description=topicOverviews[item.id][0];
 const summary=description.length<=160?description:description.slice(0,157).replace(/\s+\S*$/,"")+"…";
 return pageMetadata(item.name, summary, typeUrl(group, item));
}
export default function CatalogueProduct({group,item}:{group:CatalogueGroup;item:CatalogueType}) {
 const sections=productSections(group,item);const kind=item.kind??group.kind;
 const url=`${site.domain}${typeUrl(group,item)}`;
 const crumbs=[{name:"Home",path:"/"},{name:"Oil & Gas",path:catalogueRoot},{name:kind==="Service"?"Services":kind==="Software"?"Software":"Equipment",path:sectionUrl(kind)},{name:group.name,path:groupUrl(group,kind)},{name:item.name,path:typeUrl(group,item)}];
 const schema=[{"@context":"https://schema.org","@type":"WebPage",name:item.name,description:topicOverviews[item.id][0],url,about:{"@type":"Thing",name:item.name}},{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:crumbs.map((c,i)=>({"@type":"ListItem",position:i+1,name:c.name,item:site.domain+c.path}))}];
 return <>
  <BreadcrumbBar>
   <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-muted">{crumbs.map((c,i)=><span key={c.path} className="flex gap-2">{i>0&&<span aria-hidden="true">/</span>}{i===crumbs.length-1?<span aria-current="page">{c.name}</span>:<Link href={c.path}>{c.name}</Link>}</span>)}</nav>
  </BreadcrumbBar>
  <section className="mx-auto grid max-w-6xl items-start gap-8 px-4 py-12 sm:grid-cols-[230px_minmax(0,1fr)] lg:grid-cols-[280px_minmax(0,1fr)]">
   <aside className="order-2 min-w-0 sm:order-1 sm:sticky sm:top-20 sm:max-h-[calc(100dvh-6rem)] sm:overflow-y-auto"><div className="max-h-72 overflow-y-auto sm:max-h-none sm:overflow-visible"><CatalogueHierarchy activeKind={kind} activeGroup={group} activeItem={item}/></div><div className="mt-5"><TableOfContents containerId="product-information"/></div></aside>
   <article id="product-information" data-product-content className="order-1 min-w-0 sm:order-2 space-y-8">
    <header><h1 id="information-0" className="scroll-mt-24 text-3xl font-bold sm:text-4xl">{item.name}</h1><p className="mt-5 text-lg leading-relaxed text-muted">{item.description}</p>
      <a href="#request" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4">
        {kind === "Service" ? "Discuss this service scope" : kind === "Software" ? "Ask about licensing and support" : "Request a quote for this equipment"}
      </a>
    </header>
    {sections.map((section,index)=><section key={section.title}>{index > 0 && <h2 id={section.anchor ?? `information-${index}`} className="scroll-mt-24 text-xl font-bold sm:text-2xl">{section.title}</h2>}{section.paragraphs.filter(paragraph => paragraph !== item.description).map((paragraph,i)=><p key={i} className="mt-4 leading-7 text-muted">{paragraph}</p>)}{section.links && <ul className="mt-4 list-disc space-y-2 pl-5">{section.links.map(link=><li key={link.href}><Link href={link.href} className="text-accent underline underline-offset-4">{link.label}</Link></li>)}</ul>}</section>)}
   </article>
  </section>
  <section id="request" tabIndex={-1} aria-labelledby="request-title" className="scroll-mt-24 border-t border-line bg-oil-800"><div className="mx-auto max-w-3xl px-4 py-12"><h2 id="request-title" className="text-2xl font-bold">Enquire about {item.name.toLowerCase()}</h2><p className="mb-7 mt-4 leading-relaxed text-muted">{kind === "Equipment" ? "This is an equipment guide, not a stock listing or confirmed offer. Send your specification; availability, origin, condition, conformity documents and commercial terms require a written quotation." : kind === "Software" ? "This is a software requirements guide. Licensing, compatibility, support and commercial terms need confirmation for the proposed solution. Send your intended use and integration requirements." : "This is a service-scope guide. Provider qualifications, deliverables, exclusions, location and schedule need confirmation for your project. Send your scope and acceptance requirements."}</p><RfqForm options={rfqOptions} key={typeUrl(group,item)} initialCategory={group.name} initialItem={item.name} initialKind={kind} sourcePage={typeUrl(group,item)}/></div></section>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
 </>;
}
