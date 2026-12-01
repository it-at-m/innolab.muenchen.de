import { defineConfig } from "vitepress";

export default defineConfig({
  title: "InnovationLab",
  description: "Website des InnovationLab der Stadt München",
  base: "/",
  lang: "de-DE",

  srcExclude: [
    "README.md",
    "CODE_OF_CONDUCT.md",
    "LICENSE",
    "LICENSE.md",
    "blog/**",
    // Hackathons are temporarily disabled
    "hackathons/**",
  ],

  markdown: {
    theme: {
      light: "github-light-high-contrast",
      dark: "github-dark-high-contrast",
    },
  },

  head: [
    [
      "link",
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/images/logo.svg",
        media: "(prefers-color-scheme: light)",
      },
    ],
    [
      "link",
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/images/logo_white.svg",
        media: "(prefers-color-scheme: dark)",
      },
    ],
  ],

  themeConfig: {
    logo: {
      light: "/images/logo.svg",
      dark: "/images/logo_white.svg",
    },

    nav: [
      { text: "Startseite", link: "/" },
      { text: "Projekte", link: "/projekte/" },
      { text: "Team", link: "/team/" },
    ],

    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/it-at-m/innolab.muenchen.de",
        ariaLabel: "GitHub-Repository",
      },
      {
        icon: "mastodon",
        link: "https://social.muenchen.de/@innoLab",
        ariaLabel: "Mastodon-Profil",
      },
    ],

    outline: { label: "Auf dieser Seite" },
    docFooter: { prev: "Vorherige Seite", next: "Nächste Seite" },
    darkModeSwitchLabel: "Erscheinungsbild",
    lightModeSwitchTitle: "Zu hellem Design wechseln",
    darkModeSwitchTitle: "Zu dunklem Design wechseln",
    sidebarMenuLabel: "Menü",
    returnToTopLabel: "Zurück nach oben",
    langMenuLabel: "Sprache wechseln",
    skipToContentLabel: "Zum Inhalt springen",

    notFound: {
      title: "Seite nicht gefunden",
      quote: "Die aufgerufene Seite existiert nicht oder wurde verschoben.",
      linkLabel: "Zur Startseite",
      linkText: "Zur Startseite",
    },

    footer: {
      message:
        'Mit <span class="heart" title="und viel Kaffee">❤</span> gemacht von it@M | <a href="/impressum">Impressum & Datenschutz</a> | <a href="/accessibility">Barrierefreiheit</a>',
    },
  },
});
