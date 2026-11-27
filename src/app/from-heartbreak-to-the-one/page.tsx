import type { Metadata } from "next";

import {
  HeartbreakHero,
  HeartbreakLetter,
  HeartbreakImagine,
  HeartbreakInvite,
  HeartbreakChoose,
  HeartbreakFinal,
} from "@/components/heartbreak/HeartbreakSections";
import { HeartbreakBar } from "@/components/heartbreak/HeartbreakBar";
import { COPY } from "@/constants/copy";

const PATH = "/from-heartbreak-to-the-one";
const OG_IMAGE = "/images/og.jpg";

export const metadata: Metadata = {
  title: COPY.heartbreak.meta.title,
  description: COPY.heartbreak.meta.description,
  alternates: { canonical: PATH },
  openGraph: {
    title: COPY.heartbreak.meta.title,
    description: COPY.heartbreak.meta.description,
    url: PATH,
    images: [OG_IMAGE],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: COPY.heartbreak.meta.title,
    description: COPY.heartbreak.meta.description,
    images: [OG_IMAGE],
  },
};

const HeartbreakPage = () => (
  <>
    <HeartbreakHero />
    <HeartbreakLetter />
    <HeartbreakImagine />
    <HeartbreakInvite />
    <HeartbreakChoose />
    <HeartbreakFinal />
    <HeartbreakBar />
  </>
);

export default HeartbreakPage;
