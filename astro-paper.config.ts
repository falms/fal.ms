import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://fal.ms/",
    title: "F-blog",
    // description: "デジモノ好きの戯言日記",
    description: "",
    author: "falms",
    profile: "https://fal.ms",
    // ogImage: "default-og.jpg",
    lang: "ja",
    timezone: "Asia/Tokyo",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
    scheduledPostMargin: 15 * 60 * 1000,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: false,
    showArchives: false,
    showBackButton: false,
    editPost: {
      enabled: false,
    },
    search: false,
  },
  socials: [
    { name: "github",   url: "https://github.com/falms" },
    { name: "x",        url: "https://x.com/falms" },
    // { name: "linkedin", url: "https://www.linkedin.com/in/username/" },
    // { name: "mail",     url: "mailto:@gmail.com" },
  ],
  shareLinks: [
    // { name: "whatsapp", url: "https://wa.me/?text=" },
    // { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    // { name: "x",        url: "https://x.com/intent/post?url=" },
    // { name: "telegram", url: "https://t.me/share/url?url=" },
    // { name: "pinterest", url: "https://pinterest.com/pin/create/button/?url=" },
    // { name: "mail",     url: "mailto:?subject=See%20this%20post&body=" },
  ],
});