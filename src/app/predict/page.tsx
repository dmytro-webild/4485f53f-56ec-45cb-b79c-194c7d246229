"use client";

import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroBillboardGallery from "@/components/sections/hero/HeroBillboardGallery";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import { Zap } from "lucide-react";

export default function PredictPage() {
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
      {/* Navbar */}
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="LiverLens"
          navItems={[
            { name: "Home", id: "/" },
            { name: "Features", id: "features" },
            { name: "Dashboard", id: "dashboard" },
            { name: "Pricing", id: "pricing" },
          ]}
          button={{
            text: "Start Prediction",
            href: "/predict",
          }}
          animateOnLoad={true}
        />
      </div>

      {/* Prediction Hero Section */}
      <div id="prediction-hero" data-section="prediction-hero">
        <HeroBillboardGallery
          title="Get Your Liver Health Assessment"
          description="Upload your medical reports or enter your liver function test values to receive an instant AI-powered cirrhosis prediction. Our ensemble machine learning model processes your data securely and provides personalized insights with a detailed risk assessment report."
          background={{ variant: "aurora" }}
          tag="Instant Assessment"
          tagIcon={Zap}
          tagAnimation="slide-up"
          buttons={[
            {
              text: "Upload Medical Report",
              href: "#",
            },
            {
              text: "Enter Data Manually",
              href: "#",
            },
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            {
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/ai-powered-prediction-results-screen-sho-1773057927225-c39384bf.png?_wi=2",
              imageAlt: "AI Prediction Results",
            },
            {
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/modern-medical-dashboard-interface-for-l-1773057928692-5d93d9a3.png?_wi=2",
              imageAlt: "LiverLens Dashboard Interface",
            },
            {
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/personalized-health-recommendations-inte-1773057927237-a0b64ab0.png?_wi=2",
              imageAlt: "Personalized Health Recommendations",
            },
            {
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/liver-disease-risk-score-calculation-dis-1773057926769-fafd9b57.png?_wi=2",
              imageAlt: "Risk Score Calculation",
            },
          ]}
          mediaAnimation="blur-reveal"
          useInvertedBackground={false}
        />
      </div>

      {/* Footer */}
      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="LiverLens"
          columns={[
            {
              items: [
                {
                  label: "Home",
                  href: "/",
                },
                {
                  label: "Features",
                  href: "#features",
                },
                {
                  label: "Pricing",
                  href: "#pricing",
                },
                {
                  label: "About",
                  href: "/",
                },
              ],
            },
            {
              items: [
                {
                  label: "Patient Portal",
                  href: "/predict",
                },
                {
                  label: "Doctor Interface",
                  href: "/predict",
                },
                {
                  label: "Medical Report Upload",
                  href: "/predict",
                },
                {
                  label: "Health Dashboard",
                  href: "/predict",
                },
              ],
            },
            {
              items: [
                {
                  label: "Documentation",
                  href: "#",
                },
                {
                  label: "API Reference",
                  href: "#",
                },
                {
                  label: "Blog",
                  href: "#",
                },
                {
                  label: "Contact",
                  href: "#",
                },
              ],
            },
            {
              items: [
                {
                  label: "Privacy Policy",
                  href: "#",
                },
                {
                  label: "Terms of Service",
                  href: "#",
                },
                {
                  label: "Security",
                  href: "#",
                },
                {
                  label: "Compliance",
                  href: "#",
                },
              ],
            },
            {
              items: [
                {
                  label: "Twitter",
                  href: "https://twitter.com",
                },
                {
                  label: "LinkedIn",
                  href: "https://linkedin.com",
                },
                {
                  label: "GitHub",
                  href: "https://github.com",
                },
                {
                  label: "Email",
                  href: "mailto:support@liverlens.io",
                },
              ],
            },
          ]}
        />
      </div>
    </ThemeProvider>
  );
}