"use client";

import * as React from "react";

import { Chip } from "@/components/ui/chip";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { groupFromParam, type GroupId } from "../categories";
import { recentSlugs } from "../play-history";

export type CatalogItem = {
  slug: string;
  /** Every group the game shows up under. */
  groups: GroupId[];
  /** In the Featured section, so left out of "More games" when nothing is picked. */
  featured: boolean;
  /** The game's card, rendered on the server. */
  card: React.ReactNode;
};

type Heading = { eyebrow: string; title: string; description: string };

type Props = {
  /** The four filter groups, in display order, with their translated labels. */
  groups: { id: GroupId; label: string }[];
  items: CatalogItem[];
  /** The Featured section, rendered on the server; shown only when no group is picked. */
  featured?: React.ReactNode;
  allLabel: string;
  chipsLabel: string;
  recent: Heading;
  more: Heading;
  /** Eyebrow and description above a picked group's grid; its title is the group label. */
  picked: Omit<Heading, "title">;
  /** Shown after the games in "More games" (the "more games coming" card). */
  trailing?: React.ReactNode;
};

/**
 * The game list on /games. With nothing picked: Featured, Recently played (from this
 * browser) and every other game. A picked group hides those sections and shows every
 * game in it. Cards are rendered on the server and the first paint is "All", so every
 * game is in the HTML search engines see; the pick is kept in ?category= for sharing.
 */
export function GamesCatalog({ groups, items, featured, allLabel, chipsLabel, recent: recentHeading, more, picked: pickedHeading, trailing }: Props) {
  const [picked, setPicked] = React.useState<GroupId | null>(null);
  const [recent, setRecent] = React.useState<string[]>([]);

  // Read after mount: the list lives in this browser, so the server render never has it.
  React.useEffect(() => {
    setRecent(recentSlugs(items.map((item) => item.slug)).slice(0, 4));
  }, [items]);

  React.useEffect(() => {
    setPicked(groupFromParam(new URLSearchParams(window.location.search).get("category")));
  }, []);

  const pick = (id: GroupId | null) => {
    setPicked(id);
    try {
      const url = new URL(window.location.href);
      if (id) url.searchParams.set("category", id);
      else url.searchParams.delete("category");
      window.history.replaceState(window.history.state, "", url);
    } catch {
      // The filter still works; only the shareable URL is not updated.
    }
  };

  const grid = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3 wide:grid-cols-4";
  const cards = (list: CatalogItem[]) => list.map((item) => <React.Fragment key={item.slug}>{item.card}</React.Fragment>);
  const pickedGroup = groups.find((group) => group.id === picked);

  return (
    <div className="space-y-12">
      <div role="group" aria-label={chipsLabel} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
        <Chip selected={picked === null} onClick={() => pick(null)}>{allLabel}</Chip>
        {groups.map((group) => (
          <Chip key={group.id} selected={picked === group.id} onClick={() => pick(group.id)}>{group.label}</Chip>
        ))}
      </div>

      {pickedGroup ? (
        <section aria-labelledby="games-picked" className="space-y-6">
          <SectionHeader titleId="games-picked" eyebrow={pickedHeading.eyebrow} title={pickedGroup.label} description={pickedHeading.description} tone="play" />
          <div className={grid}>{cards(items.filter((item) => item.groups.includes(pickedGroup.id)))}</div>
        </section>
      ) : (
        <>
          {featured}
          {recent.length ? (
            <section aria-labelledby="games-recent" className="space-y-6">
              <SectionHeader titleId="games-recent" {...recentHeading} tone="play" />
              <div className={grid}>{cards(recent.map((slug) => items.find((item) => item.slug === slug)).filter((item): item is CatalogItem => Boolean(item)))}</div>
            </section>
          ) : null}
          <section aria-labelledby="games-more" className="space-y-6">
            <SectionHeader titleId="games-more" {...more} tone="play" />
            <div className={grid}>
              {cards(items.filter((item) => !item.featured))}
              {trailing}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
