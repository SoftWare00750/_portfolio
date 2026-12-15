import React from "react";

// ─────────────────────────────────────────────────────────────
// Update your real profile links here. Nothing else needs to
// change — the icons and colors are already wired up below.
// ─────────────────────────────────────────────────────────────
const SOCIAL_LINKS = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/SoftWare00750?tab=repositories",
    icon: "https://cdn.simpleicons.org/github/white",
    color: "#181717",
  },
  {
    id: "x",
    label: "X",
    href: "https://x.com/Stephtunzzz", // TODO: replace with your actual X (Twitter) profile URL
    icon: "https://cdn.simpleicons.org/x/white",
    color: "#000000",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/in/stephen-o-2245401b7", // TODO: replace with your actual Instagram profile URL
    icon: "https://img.icons8.com/color/48/linkedin.png",
    color: "#2366ca",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://instagram.com/steph_tunz", // TODO: replace with your actual Instagram profile URL
    icon: "https://cdn.simpleicons.org/instagram/white",
    color: "#E4405F",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/+2349125174767", // TODO: replace with your actual WhatsApp number/link
    icon: "https://cdn.simpleicons.org/whatsapp/white",
    color: "#25D366",
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="socials">
          {SOCIAL_LINKS.map(({ id, label, href, icon, color }) => (
            <a
              key={id}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <span
                className="social-icon-circle"
                style={{ backgroundColor: color, "--brand-color": color }}
              >
                <img src={icon} alt={label} className="social-icon" />
              </span>
            </a>
          ))}
        </div>

        <p
          style={{
            textAlign: "center",
            margin: "1.25rem 0 0",
            fontSize: "0.85rem",
            fontFamily: "Inter, system-ui, sans-serif",
          }}
        >
          <a href="/privacy.html" style={{ color: "inherit", textDecoration: "underline" }}>
            Privacy Policy
          </a>
          {" · "}
          <span>© {new Date().getFullYear()} Stephen Otunla</span>
        </p>
      </div>
    </footer>
  );
}