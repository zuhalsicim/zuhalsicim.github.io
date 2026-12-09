// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { PROJECT_SLUGS, type Lang } from "../data/types.ts";
import { STRINGS } from "../i18n.ts";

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
  const items = useMemo(() => itemsFor(lang), [lang]);
  const shown = items.filter((item) => matches(item, query.trim()));
  const current = shown[Math.min(active, shown.length - 1)];

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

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
          setQuery(event.target.value);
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
