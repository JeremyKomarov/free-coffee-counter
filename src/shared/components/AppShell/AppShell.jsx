"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Coffee, Map, Trophy } from "lucide-react";
import styles from "./AppShell.module.scss";

const NAV_ITEMS = [
  { href: "/", label: "Tracker", icon: Coffee },
  { href: "/map", label: "Map", icon: Map },
  { href: "/achievements", label: "Badges", icon: Trophy },
];

export default function AppShell({ children, footer }) {
  const pathname = usePathname();

  return (
    <div className={styles.shell}>
      <nav className={styles.nav} aria-label="Main">
        <Link href="/" className={styles.brand}>
          <span className={styles.brandIcon}>
            <Coffee aria-hidden="true" />
          </span>
          <span className={styles.brandText}>
            Free Coffee
            <br />
            Counter
          </span>
        </Link>

        <ul className={styles.links}>
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`${styles.link} ${active ? styles.active : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  <Icon className={styles.linkIcon} aria-hidden="true" />
                  <span className={styles.linkLabel}>{label}</span>
                </Link>
              </li>
            );
          })}
          {footer && <li className={styles.footer}>{footer}</li>}
        </ul>
      </nav>

      <main className={styles.main}>{children}</main>
    </div>
  );
}
