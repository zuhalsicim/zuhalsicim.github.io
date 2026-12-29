// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ALGOLIA_DOCSEARCH, SITE_URL } from "../config.ts";
import { PROJECT_SLUGS, type Lang } from "../data/types.ts";
import { STRINGS } from "../i18n.ts";

interface AlgoliaHit {
  readonly objectID: string;
  readonly url?: string;
  readonly hierarchy?: Readonly<Record<string, string | null | undefined>>;
}

interface AlgoliaResponse {
  readonly hits?: readonly AlgoliaHit[];
}

function hitLabel(hit: AlgoliaHit): string {
  const h = hit.hierarchy;
  if (!h) return hit.url ?? hit.objectID;
  const parts = [h.lvl0, h.lvl1, h.lvl2, h.lvl3].filter(
    (part): part is string => typeof part === "string" && part.trim().length > 0,
  );
  return parts.length > 0 ? parts.slice(0, 2).join(" / ") : (hit.url ?? hit.objectID);
}

function safeSitePath(rawUrl: string | undefined): string | null {
  if (!rawUrl?.startsWith(SITE_URL)) return null;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.origin !== SITE_URL) return null;
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return null;
  }
}

interface Item {
  readonly id: string;
  readonly group: string;
  readonly label: string;
  /** Extra words the filter matches, such as the English anchor id. */
  readonly keywords: string;
  readonly run: () => void;
}

function go(href: string): () => void {
  return () => {
    window.location.assign(href);
  };
}

function itemsFor(lang: Lang): Item[] {
  const t = STRINGS[lang];
  const home = lang === "en" ? "/" : `/${lang}/`;
  const skillsHref = lang === "en" ? "/skills/" : `/${lang}/skills/`;
  const projectPrefix = lang === "en" ? "/projects" : `/${lang}/projects`;
  const sections = [
    ["playground", t.playgroundNav],
    ["work", t.work],
    ["education", t.education],
    ["demos", t.demosNav],
    ["projects", t.projects],
    ["open-source", t.openSource],
    ["article", t.article],
    ["more", t.moreRepos],
    ["rule-30", t.rule30Nav],
  ] as const;
  return [
    ...sections.map(([id, label]) => ({
      id: `section-${id}`,
      group: t.groupSections,
      label,
      keywords:
        id === "playground"
          ? "playground wind tunnel float32 optics bug puzzle labor laboratuvar section abschnitt bölüm"
          : `${id} section abschnitt bölüm`,
      run: go(`${home}#${id}`),
    })),
    {
      id: "page-skills",
      group: t.groupSections,
      label: t.skillsNav,
      keywords: "skills proofs atlas stack kompetenzen beceriler",
      run: go(skillsHref),
    },
    ...PROJECT_SLUGS.map((slug) => ({
      id: `project-${slug}`,
      group: t.groupProjects,
      label: slug,
      keywords: "project projekt proje",
      run: go(`${projectPrefix}/${slug}/`),
    })),
  ];
}

function matches(item: Item, query: string): boolean {
  const haystack = `${item.label} ${item.keywords} ${item.group}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => haystack.includes(word));
}

interface Props {
  readonly lang: Lang;
  readonly onClose: () => void;
}

/**
 * A modal <dialog>: the browser traps focus, closes it on Escape and restores focus afterwards.
 * The input is an ARIA combobox; arrow keys move through the list without leaving the input.
 */
export function CommandPalette({ lang, onClose }: Props) {
  const t = STRINGS[lang];
  const dialog = useRef<HTMLDialogElement>(null);
  const listId = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [docHits, setDocHits] = useState<readonly Item[]>([]);
  const items = useMemo(() => itemsFor(lang), [lang]);
  const trimmed = query.trim();
  const localShown = items.filter((item) => matches(item, trimmed));
  const shown =
    trimmed.length >= 2 && docHits.length > 0 ? [...localShown, ...docHits] : localShown;
  const current = shown[Math.min(active, shown.length - 1)];

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  useEffect(() => {
    if (trimmed.length < 2 || typeof fetch !== "function") {
      return;
    }
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      const endpoint = `${ALGOLIA_DOCSEARCH.connectOrigin}/1/indexes/${encodeURIComponent(ALGOLIA_DOCSEARCH.indexName)}/query`;
      fetch(endpoint, {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          "X-Algolia-Application-Id": ALGOLIA_DOCSEARCH.appId,
          "X-Algolia-API-Key": ALGOLIA_DOCSEARCH.searchApiKey,
        },
        body: JSON.stringify({ query: trimmed, hitsPerPage: 5 }),
      })
        .then((res) => (res.ok ? (res.json() as Promise<AlgoliaResponse>) : null))
        .then((data) => {
          if (!data?.hits) return;
          const seen = new Set<string>();
          const mapped: Item[] = [];
          for (const hit of data.hits) {
            const path = safeSitePath(hit.url);
            if (!path || seen.has(path)) continue;
            seen.add(path);
            mapped.push({
              id: `doc-${hit.objectID}`,
              group: "Docs",
              label: hitLabel(hit),
              keywords: trimmed,
              run: go(path),
            });
          }
          setDocHits(mapped);
        })
        .catch(() => {
          setDocHits([]);
        });
    }, 220);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [trimmed]);

  const choose = (item: Item) => {
    dialog.current?.close();
    item.run();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((index) => (index + step + shown.length) % Math.max(shown.length, 1));
    } else if (event.key === "Enter" && current) {
      event.preventDefault();
      choose(current);
    }
  };

  return (
    <dialog ref={dialog} className="palette" aria-label={t.paletteLabel} onClose={onClose}>
      <input
        className="palette-input"
        type="text"
        role="combobox"
        aria-expanded="true"
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={current ? `${listId}-${current.id}` : undefined}
        aria-label={t.paletteLabel}
        placeholder={t.palette}
        autoComplete="off"
        spellCheck={false}
        value={query}
        onChange={(event) => {
          const next = event.target.value;
          setQuery(next);
          if (next.trim().length < 2) setDocHits([]);
          setActive(0);
        }}
        onKeyDown={onKeyDown}
      />
      <div className="palette-list" id={listId} role="listbox" aria-label={t.paletteLabel}>
        {shown.map((item) => (
          <div
            key={item.id}
            id={`${listId}-${item.id}`}
            role="option"
            tabIndex={-1}
            aria-selected={item === current}
            className="palette-option"
            onClick={() => {
              choose(item);
            }}
            onKeyDown={onKeyDown}
          >
            <span className="palette-group">{item.group}</span>
            {item.label}
          </div>
        ))}
      </div>
      {shown.length === 0 && <p className="palette-empty">{t.paletteEmpty}</p>}
    </dialog>
  );
}
