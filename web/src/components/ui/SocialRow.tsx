import { socialIcons } from "@/components/icons";
import { site } from "@/content/site";

/* Instagram, Facebook and LinkedIn as 44px round links (blocks.py social_row). */
export function SocialRow({ dark = false }: { dark?: boolean }) {
  return (
    <ul className="m-0 flex list-none gap-2.5 p-0">
      {site.socials.map((s) => {
        const Icon = socialIcons[s.name];
        return (
          <li key={s.name}>
            <a
              href={s.href}
              aria-label={`Brain Yoga on ${s.name}`}
              className={`grid size-11 place-items-center rounded-pill border-2 ${
                dark
                  ? "border-white/50 text-white hover:bg-white/10 hover:text-white"
                  : "border-ink text-ink hover:bg-white hover:text-ink"
              }`}
            >
              <Icon size={20} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
