"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Briefcase, Crown, Scissors, ShieldCheck, Sparkles, Star, Target } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="medium"
        background="floatingGradient"
        cardStyle="glass-depth"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "home",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Gallery",
          id: "gallery",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Elite Barber"
      button={{
        text: "Book Now",
        href: "#contact",
      }}
    />
  </div>

  <div id="home" data-section="home">
      <HeroBillboardTestimonial
      background={{
        variant: "gradient-bars",
      }}
      title="Mastering the Art of Modern Grooming"
      description="Welcome to Elite Barber, where precision meets style. Elevate your look with our professional grooming services in an atmosphere of luxury and comfort."
      testimonials={[
        {
          name: "Mark D.",
          handle: "@markd",
          testimonial: "Best haircut I have ever had. The attention to detail is unmatched.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-getting-his-hair-washed_23-2149220571.jpg?_wi=1",
          imageAlt: "barber shop interior modern dark",
        },
        {
          name: "James R.",
          handle: "@j_r",
          testimonial: "Elite Barber is the go-to spot. Professional, clean, and top-tier service.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-woman-getting-ready-giving-haircut-her-client_23-2148353413.jpg?_wi=1",
          imageAlt: "barber shop interior modern dark",
        },
        {
          name: "Kevin L.",
          handle: "@kev",
          testimonial: "Always leave looking sharp. Highly recommend.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-bearded-man-barbershop-barber-work_627829-7351.jpg",
          imageAlt: "barber shop interior modern dark",
        },
        {
          name: "Sam W.",
          handle: "@samw",
          testimonial: "Great atmosphere, fantastic barbers, quality results.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/barbershop-with-client-barber_624325-2640.jpg",
          imageAlt: "barber shop interior modern dark",
        },
        {
          name: "Mike B.",
          handle: "@mikeb",
          testimonial: "The best experience I've had in a barbershop. Worth every penny.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-man-having-his-beard-combed_23-2148257038.jpg",
          imageAlt: "barber shop interior modern dark",
        },
      ]}
      buttons={[
        {
          text: "Book Now",
          href: "#contact",
        },
        {
          text: "View Services",
          href: "#services",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/medium-shot-man-getting-his-hair-washed_23-2149220571.jpg?_wi=2"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/stylist-cutting-beard-faceless-client_23-2147778868.jpg",
          alt: "Stylist cutting beard of faceless client",
        },
        {
          src: "http://img.b2bpic.net/free-photo/brush-element-shaving-tool-close-up-berber-shop_1303-20672.jpg",
          alt: "Brush element shaving tool,close up at a berber shop",
        },
        {
          src: "http://img.b2bpic.net/free-photo/hairclips-scissors-bag_23-2147778856.jpg",
          alt: "Hairclips and scissors in bag",
        },
        {
          src: "http://img.b2bpic.net/free-photo/stylish-man-having-drink-barbershop_23-2147736963.jpg",
          alt: "Stylish man having drink in barbershop",
        },
        {
          src: "http://img.b2bpic.net/free-photo/handsome-businessman-barbershop_1157-21635.jpg",
          alt: "Handsome businessman in a barbershop",
        },
      ]}
      marqueeItems={[
        {
          type: "text-icon",
          text: "Premium Quality",
          icon: ShieldCheck,
        },
        {
          type: "text-icon",
          text: "Expert Barbers",
          icon: Scissors,
        },
        {
          type: "text-icon",
          text: "Modern Style",
          icon: Sparkles,
        },
        {
          type: "text-icon",
          text: "Luxury Space",
          icon: Crown,
        },
        {
          type: "text-icon",
          text: "Precision Cuts",
          icon: Target,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Crafted for the Modern Gentleman"
      description={[
        "Founded with a vision for perfection, Elite Barber focuses on high-end grooming experiences. Our team of expert stylists treats every appointment as a craft, ensuring you leave our chair feeling confident and refreshed.",
        "Whether you need a classic trim or a full modern transformation, our shop offers the highest standard of service in a space designed just for you.",
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          icon: Scissors,
          title: "Precision Haircuts",
          description: "Customized haircuts tailored to your head shape and hair texture.",
        },
        {
          icon: Briefcase,
          title: "Beard Grooming",
          description: "Professional trimming and shaping to keep your beard sharp and healthy.",
        },
        {
          icon: Star,
          title: "Full Styling",
          content: "Complete hair and grooming styling using premium products.",
          description: "Complete hair and grooming styling using premium products.",
        },
      ]}
      title="Premium Grooming Services"
      description="Comprehensive care tailored to your unique style and needs."
    />
  </div>

  <div id="gallery" data-section="gallery">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "1",
          brand: "Style",
          name: "Modern Fade",
          price: "Featured",
          rating: 5,
          reviewCount: "50+",
          imageSrc: "http://img.b2bpic.net/free-photo/studio-portrait-blond-male-with-crossed-tattooed-arms-dressed-plaid-shirt-isolated-grey-vignette-background_613910-11801.jpg",
        },
        {
          id: "2",
          brand: "Style",
          name: "Classic Taper",
          price: "Featured",
          rating: 5,
          reviewCount: "45+",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-bearded-traveler-male-dressed-fleece-shirt-wild-park-background_613910-12816.jpg",
        },
        {
          id: "3",
          brand: "Style",
          name: "Beard Detail",
          price: "Featured",
          rating: 5,
          reviewCount: "60+",
          imageSrc: "http://img.b2bpic.net/free-photo/brunette-man-lies-with-open-eyes-while-barber-cuts-his-beard_1304-2776.jpg",
        },
        {
          id: "4",
          brand: "Style",
          name: "Textured Crop",
          price: "Featured",
          rating: 5,
          reviewCount: "30+",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-sexy-handsome-fashion-male-model-man-dressed-elegant-suit-black-studio-lights-background_158538-9659.jpg",
        },
        {
          id: "5",
          brand: "Style",
          name: "Executive Cut",
          price: "Featured",
          rating: 5,
          reviewCount: "40+",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-man-close-up-hard-light_1321-499.jpg",
        },
        {
          id: "6",
          brand: "Style",
          name: "Premium Grooming",
          price: "Featured",
          rating: 5,
          reviewCount: "70+",
          imageSrc: "http://img.b2bpic.net/free-photo/red-haired-girl-wear-short-denim-shorts-white-blouse-posed-industrial-machine-factory_627829-11526.jpg",
        },
      ]}
      title="Our Signature Styles"
      description="See the results of our dedication to quality."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="Get in touch"
      title="Book Your Appointment"
      description="Ready for a transformation? Give us a call or book your next session using our online portal below. We look forward to seeing you."
      mediaAnimation="slide-up"
      mediaPosition="right"
      imageSrc="http://img.b2bpic.net/free-photo/side-view-woman-getting-ready-giving-haircut-her-client_23-2148353413.jpg?_wi=2"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Services",
              href: "#services",
            },
            {
              label: "Gallery",
              href: "#gallery",
            },
          ],
        },
        {
          items: [
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "Book Now",
              href: "#contact",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Elite Barber"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
