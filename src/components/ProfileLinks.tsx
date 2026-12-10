// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { PROFILES, PUBLISHED_TOOLS, type ProfileId } from "../data/profile.ts";
import { LOGOS } from "./logos.ts";

interface ItemProps {
  readonly id: ProfileId;
  readonly href: string;
  readonly text: string;
  /** Left out of the printed page, which has no room for every profile. */
  readonly screenOnly: boolean;
  readonly sameAs?: boolean;
}

/** A link with the brand logo before its text. The text names the link; readers skip the logo. */
function ProfileItem({ id, href, text, screenOnly, sameAs = false }: ItemProps) {
  const logo = LOGOS[id];
  return (
    <li className={screenOnly ? "screen-only" : undefined}>
      <a href={href} rel={sameAs ? "me" : undefined}>
        <svg
          className="logo"
          viewBox={logo.viewBox ?? "0 0 24 24"}
          width="1em"
          height="1em"
          aria-hidden="true"
          focusable="false"
        >
          <path d={logo.path} />
        </svg>
        {text}
      </a>
    </li>
  );
}

const PRIMARY_PROFILE_IDS: ReadonlySet<ProfileId> = new Set([
  "github",
  "linkedin",
  "orcid",
  "huggingface",
  "pypi",
]);

/** Profiles as items of a contact list, optionally filtered to primary hero or secondary footer links. */
export function ProfileItems({
  group = "all",
}: {
  readonly group?: "all" | "primary" | "secondary";
}) {
  const list =
    group === "primary"
      ? PROFILES.filter((profile) => PRIMARY_PROFILE_IDS.has(profile.id))
      : group === "secondary"
        ? PROFILES.filter((profile) => !PRIMARY_PROFILE_IDS.has(profile.id))
        : PROFILES;
  return (
    <>
      {list.map((profile) => (
        <ProfileItem
          key={profile.id}
          id={profile.id}
          href={profile.href}
          text={profile.label}
          screenOnly={!profile.printed}
          sameAs={profile.sameAs}
        />
      ))}
    </>
  );
}

/** Published packages, GitHub Marketplace actions, and MCP listings shown in the open-source section. */
export function PublishedItems() {
  return (
    <>
      {PUBLISHED_TOOLS.map((tool) => (
        <ProfileItem
          key={tool.href}
          id={tool.icon}
          href={tool.href}
          text={tool.label}
          screenOnly={false}
        />
      ))}
    </>
  );
}
