import PageHero from "../components/PageHero";
import { Link } from "react-router-dom";
import ServiceHero from "../pagesections/services/ServiceHero";
import ServiceAbout from "../pagesections/services/ServiceAbout";
import OfferServices from "../pagesections/services/OfferServices";

const services = [
  {
    num: "01",
    title: "Photography Services",
    desc: "Our photography services are designed to capture the moments that matter most — authentically, artistically, and timelessly. From romantic couple portraits to meaningful pre-wedding sessions and full-scale wedding day coverage, we create images that reflect real emotions and personal stories. Whether it's a quiet glance or a grand celebration, our team ensures every frame is captured with care, creativity, and a deep understanding of your vision.",
    img: "https://darkslateblue-skunk-327161.hostingersite.com/wp-content/uploads/2020/10/WhatsApp-Image-2025-08-21-at-11.33.09-720x540.jpeg",
  },
  {
    num: "02",
    title: "Cinematic Videography",
    desc: "Experience storytelling at its finest through our cinematic videography. Each film we create is carefully directed, edited, and crafted to reflect your journey with depth and emotion. From beautifully shot love stories to elegant wedding films and high-energy event highlights, we turn real-life moments into cinematic memories. Perfect for couples who want more than just documentation — they want a story worth watching again and again.",
    img: "https://darkslateblue-skunk-327161.hostingersite.com/wp-content/uploads/2020/10/airaa7.jpg",
  },
  {
    num: "03",
    title: "Traditional & Cultural Ceremonies",
    desc: "We honor the richness of tradition and culture through our thoughtful coverage of milestone ceremonies. Whether it's a puberty ceremony, mehndi, haldi, engagement, or reception, our team captures every detail and ritual with cultural sensitivity and artistic flair. These moments are more than just events — they are deeply rooted in emotion, family, and heritage, and we're here to preserve them with authenticity and beauty.",
    img: "https://darkslateblue-skunk-327161.hostingersite.com/wp-content/uploads/2020/10/c6.jpg",
  },
  {
    num: "04",
    title: "Add-On Services",
    desc: "Enhance your visual experience with our carefully curated add-on services. From custom-designed photo albums and premium prints to drone footage and social media-friendly teasers, we offer a variety of ways to relive and share your memories. Need help planning the concept or styling your shoot? Our creative team is here to guide you, ensuring that every detail is aligned with your story and style.",
    img: "https://darkslateblue-skunk-327161.hostingersite.com/wp-content/uploads/2020/10/airaa4.jpg",
  },
];

export default function Services() {
  return (
    <>
      <ServiceHero />
      <ServiceAbout />
      <OfferServices />
    </>
  );
}
