"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroBillboardGallery from "@/components/sections/hero/HeroBillboardGallery";
import TextSplitAbout from "@/components/sections/about/TextSplitAbout";
import FeatureCardTwentySix from "@/components/sections/feature/FeatureCardTwentySix";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import { ArrowRight } from "lucide-react";

export default function DoctorInterfacePage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Features", id: "#features" },
    { name: "Dashboard", id: "/dashboard" },
    { name: "Pricing", id: "#pricing" },
  ];

  const footerColumns = [
    {
      items: [
        { label: "Home", href: "/" },
        { label: "Features", href: "#features" },
        { label: "Pricing", href: "#pricing" },
        { label: "About", href: "/about" },
      ],
    },
    {
      items: [
        { label: "Patient Portal", href: "/dashboard" },
        { label: "Doctor Interface", href: "/doctor-interface" },
        { label: "Medical Report Upload", href: "#" },
        { label: "Health Dashboard", href: "/dashboard" },
      ],
    },
    {
      items: [
        { label: "Documentation", href: "#" },
        { label: "API Reference", href: "#" },
        { label: "Blog", href: "#" },
        { label: "Contact", href: "#" },
      ],
    },
    {
      items: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
        { label: "Security", href: "#" },
        { label: "Compliance", href: "#" },
      ],
    },
    {
      items: [
        { label: "Twitter", href: "https://twitter.com" },
        { label: "LinkedIn", href: "https://linkedin.com" },
        { label: "GitHub", href: "https://github.com" },
        { label: "Email", href: "mailto:support@liverlens.io" },
      ],
    },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="largeSmall"
      background="aurora"
      cardStyle="outline"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="LiverLens"
          navItems={navItems}
          button={{ text: "Start Prediction", href: "/predict" }}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardGallery
          title="Clinical Decision Support for Healthcare Providers"
          description="Comprehensive doctor interface for reviewing patient data, accessing AI predictions, generating detailed medical reports, and collaborating on treatment plans. Built for efficiency and clinical excellence."
          background={{ variant: "aurora" }}
          tag="Clinical Portal"
          tagAnimation="slide-up"
          buttons={[
            { text: "Access Patient Database", href: "#" },
            { text: "View Documentation", href: "#" },
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/doctor-interface-portal-showing-patient--1773057929534-04cd7a76.png?_wi=2",
              imageAlt: "Doctor Portal",
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/advanced-health-analytics-visualization--1773057929959-018bebe5.png?_wi=3",
              imageAlt: "Patient Analytics",
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/medical-report-document-with-patient-dat-1773057927878-6f66422b.png?_wi=2",
              imageAlt: "Medical Report Analysis",
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/ai-powered-prediction-results-screen-sho-1773057927225-c39384bf.png?_wi=3",
              imageAlt: "AI Prediction Results",
            },
          ]}
          mediaAnimation="blur-reveal"
          useInvertedBackground={false}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwentySix
          title="Doctor Interface Capabilities"
          description="Professional tools designed for clinical workflows and patient management"
          tag="Clinical Tools"
          features={[
            {
              title: "Patient Management System",
              description: "View and manage multiple patient records with comprehensive health histories. Filter by risk level, disease stage, or date. Access full patient profiles with medical histories and previous predictions.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/modern-medical-dashboard-interface-for-l-1773057928692-5d93d9a3.png?_wi=4",
              imageAlt: "Patient Management",
              buttonIcon: ArrowRight,
              buttonHref: "#",
            },
            {
              title: "AI Prediction Analytics",
              description: "Review detailed AI predictions for each patient with confidence scores and risk assessments. Access explainable AI features showing which factors contribute most to predictions.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/advanced-machine-learning-prediction-eng-1773057926885-dd3c59b6.png?_wi=3",
              imageAlt: "AI Analytics",
              buttonIcon: ArrowRight,
              buttonHref: "#",
            },
            {
              title: "Medical Report Generation",
              description: "Generate comprehensive medical reports with patient data, clinical findings, risk assessments, and treatment recommendations. Export as PDF for patient records.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/medical-report-document-with-patient-dat-1773057927878-6f66422b.png?_wi=3",
              imageAlt: "Report Generation",
              buttonIcon: ArrowRight,
              buttonHref: "#",
            },
          ]}
          textboxLayout="default"
          useInvertedBackground={true}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="Designed for Clinical Excellence"
          description={[
            "The doctor interface provides everything healthcare providers need for efficient patient management. Streamline your cirrhosis screening workflow with AI-powered predictions and comprehensive patient analytics.",
            "Quickly review patient lab results, medical histories, and risk assessments. Our interface prioritizes critical information, allowing you to make informed clinical decisions faster than ever before.",
            "Generate detailed medical reports with a single click. Share findings with patients and colleagues, collaborate on treatment plans, and maintain complete documentation for compliance and patient care continuity.",
          ]}
          buttons={[{ text: "Start Using Today", href: "#" }]}
          showBorder={true}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis logoText="LiverLens" columns={footerColumns} />
      </div>
    </ThemeProvider>
  );
}