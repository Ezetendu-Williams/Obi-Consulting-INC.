import { APP_NAME, DESCRIPTION, DOMAIN_NAME, ADMIN_PHONE_NUMBER } from "@/data/data";
import { Metadata } from "next";

const keywords = [
  "legion",
  "legion of mary",
  "praesidium",
  "catholic",
  "rosary",
  "database",
  "catena",
  "frank duff",
  "Mother of God Praesidium",
  "St Dominic's Catholic Church",
];

export const METADATA: Metadata = {
  title: APP_NAME,
  description: DESCRIPTION,
  manifest: "/manifest.json",
  applicationName: APP_NAME,
  keywords,
  robots: {
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
    follow: true,
    index: true,
    googleBot: {
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
      follow: true,
      index: true,
      indexifembedded: true,
      noarchive: false,
      nocache: false,
      noimageindex: false,
      nositelinkssearchbox: true,
      nosnippet: true,
      notranslate: false,
      unavailable_after: "no",
    },
    indexifembedded: true,
    noarchive: false,
    nocache: false,
    noimageindex: false,
    nositelinkssearchbox: true,
    nosnippet: true,
    notranslate: false,
    unavailable_after: "no",
  },
  icons: ["/logo.png"],
  appleWebApp: {
    capable: true,
    startupImage: "/logo.png",
    statusBarStyle: "default",
    title: APP_NAME,
  },
  authors: [
    {
      name: APP_NAME,
      url: DOMAIN_NAME,
    },
    {
      name: "Ezetendu Williams",
      url: "https://ezetendu-williams-portfolio.vercel.app/",
    },
  ],
  assets: [
    "/logo.png",
    "/main-bg-big.png",
    "/main-bg-sm.png",
    "/contact-us.jpg",
  ],
  category: "Religion",
  generator: "React",
  publisher: "Vercel",
  referrer: "no-referrer",
  classification: "Religion",
  abstract:
    "User database manager and prayer app for Our Lady Mother of God Praesidium",
  alternates: {
    canonical: DESCRIPTION,
    languages: { en: "EN_US" },
  },
  archives: DESCRIPTION,
  creator: "Ezetendu Williams",
  formatDetection: {
    address: true,
    date: true,
    email: true,
    telephone: true,
    url: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: DOMAIN_NAME,
    siteName: APP_NAME,
    countryName: "Nigeria",
    determiner: "the",
    description: DESCRIPTION,
    images: ["/logo.png"],
    phoneNumbers: ADMIN_PHONE_NUMBER,
    title: APP_NAME,
  },
  twitter: {
    card: "summary_large_image",
    title: APP_NAME,
    description: DESCRIPTION,
    images: ["/logo.png"],
  },
  metadataBase: new URL(DOMAIN_NAME),
  appLinks: {
    ios: {
      url: "https://mog-praesidium@vercel.app",
      app_name: "Obi Consulting",
      app_store_id: "6533903514",
    },
    android: {
      url: "https://obiconsulting.vercel.app",
      package: "com.obiconsulting.app",
      app_name: "Obi Consulting",
      class: "hey",
    },
  },
  bookmarks: "https://mog-praesidium@vercel.app",
  facebook: {
    admins: "Ezetendu Obi",
    appId: undefined,
  },
  itunes: {
    appId:"6533903514",
    appArgument: "Obi consulting"
  },
  pagination: {
    previous: null,
    next: null
  },
  verification: {
    google: null,
    me: null,
    other: undefined,
    yahoo: null,
    yandex: null
  },
  other: {
    project: "sales force app"
  },
  pinterest: {
    richPin: true
  }
};
