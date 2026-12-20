import HierarchyBranch from "@/components/HierarchyBranch";
import Link from "next/link";
import {
  catalogue,
  catalogueRoot,
  catalogueSections,
  groupUrl,
  sectionUrl,
  typeUrl,
  type CatalogueGroup,
  type CatalogueType,
  type RequirementKind,
} from "@/lib/catalogue";

type Props = {
  activeKind?: RequirementKind;
  activeGroup?: CatalogueGroup;
  activeItem?: CatalogueType;
};

function sectionLabel(kind: RequirementKind) {
  if (kind === "Service") return "Services";
  if (kind === "Software") return "Software";
  return "Equipment";
}

export default function CatalogueHierarchy({ activeKind, activeGroup, activeItem }: Props) {
  return (
    <nav aria-label="Oil and gas catalogue hierarchy" className="rounded-lg border border-line bg-white">
      <Link href={catalogueRoot} aria-current={!activeKind ? "page" : undefined} className="block border-b border-line px-4 py-4 font-bold">
        Oil & Gas
      </Link>
      <div className="divide-y divide-line">
        {catalogueSections.map((section) => {
          const sectionActive = activeKind === section.kind;
          const sectionGroups = catalogue.filter((group) => group.types.some((item) => (item.kind ?? group.kind) === section.kind));
          return (
            <HierarchyBranch key={section.slug} label={sectionLabel(section.kind)} href={sectionUrl(section.kind)} expanded={sectionActive} current={sectionActive && !activeGroup}>
              <div className="border-t border-line py-2">
                {sectionGroups.map((group) => {
                  const groupActive = activeGroup?.slug === group.slug && sectionActive;
                  const items = group.types.filter((item) => (item.kind ?? group.kind) === section.kind);
                  return (
                    <HierarchyBranch key={group.slug} nested label={group.name} href={groupUrl(group, section.kind)} expanded={groupActive} current={groupActive && !activeItem}>
                      <ul className="ml-6 border-l border-line py-1">
                        {items.map((item) => {
                          const itemActive = activeItem?.id === item.id;
                          return (
                            <li key={item.id}>
                              <Link
                                href={typeUrl(group, item)}
                                aria-current={itemActive ? "page" : undefined}
                                className={`block px-4 py-2 text-sm leading-5 ${
                                  itemActive
                                    ? "border-l-4 border-accent bg-oil-800 font-semibold text-foreground"
                                    : "text-muted hover:bg-oil-800 hover:text-accent"
                                }`}
                              >
                                {item.name}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </HierarchyBranch>
                  );
                })}
              </div>
            </HierarchyBranch>
          );
        })}
      </div>
    </nav>
  );
}
