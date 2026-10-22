import Link from "next/link";
import Image from "next/image";
import type { TeamMember } from "@/data/team";

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");
}

/**
 * Scheda persona, usata da /team e dalle sezioni team delle aree.
 *
 * La foto viene da `member.photo` (team.ts). Senza foto non riserva lo
 * spazio del ritratto: un riquadro vuoto pesa più di una riga pulita.
 */
export function PersonCard({
  member,
}: {
  member: Pick<
    TeamMember,
    "slug" | "name" | "role" | "shortDescription" | "photo"
  >;
}) {
  const photo = member.photo
    ? { src: member.photo, alt: `${member.name}, ${member.role}` }
    : undefined;

  return (
    <Link
      href={`/team/${member.slug}`}
      className="group flex flex-col border-t border-line pt-6 transition-colors hover:border-area"
    >
      {photo ? (
        <div className="relative mb-5 aspect-[4/5] w-full overflow-hidden bg-paper-alt">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            // Ritratti in piedi: il centro in alto tiene il viso nel
            // riquadro anche quando la foto è più alta del 4:5.
            className="object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
      ) : (
        <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-area/10 font-display text-sm text-area">
          {initials(member.name)}
        </span>
      )}

      <h3 className="heading-sub transition-colors group-hover:text-area">
        {member.name}
      </h3>
      <p className="eyebrow mt-2">{member.role}</p>
      <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-ink-soft">
        {member.shortDescription}
      </p>
    </Link>
  );
}
