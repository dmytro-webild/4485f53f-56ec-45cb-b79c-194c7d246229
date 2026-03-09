"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroBillboardGallery from "@/components/sections/hero/HeroBillboardGallery";
import TextSplitAbout from "@/components/sections/about/TextSplitAbout";
import MetricCardThree from "@/components/sections/metrics/MetricCardThree";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import { TrendingUp, CheckCircle, Heart, BarChart3, ArrowRight } from "lucide-react";

export default function DashboardPage() {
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
          title="Your Personal Liver Health Dashboard"
          description="Monitor your liver health metrics in real-time. Track disease progression, view personalized insights, and access AI-powered predictions all in one intuitive interface. Your health, visualized."
          background={{ variant: "aurora" }}
          tag="Patient Portal"
          tagAnimation="slide-up"
          buttons={[
            { text: "Upload Medical Report", href: "#" },
            { text: "Enter Data Manually", href: "#" },
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/modern-medical-dashboard-interface-for-l-1773057928692-5d93d9a3.png?_wi=3",
              imageAlt: "LiverLens Dashboard Interface",
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/advanced-health-analytics-visualization--1773057929959-018bebe5.png?_wi=2",
              imageAlt: "Real-time Health Analytics",
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/personalized-health-recommendations-inte-1773057927237-a0b64ab0.png?_wi=3",
              imageAlt: "Personalized Health Recommendations",
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/liver-disease-risk-score-calculation-dis-1773057926769-fafd9b57.png?_wi=3",
              imageAlt: "Risk Score Calculation",
            },
          ]}
          mediaAnimation="blur-reveal"
          useInvertedBackground={false}
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="Dashboard Features"
          description={[
            "Your personalized health dashboard gives you complete visibility into your liver health metrics. View real-time bilirubin levels, SGPT, SGOT, alkaline phosphatase, and albumin ratios with historical trend analysis.",
            "Monitor your personalized liver disease risk score updated monthly based on your clinical data. Track disease progression over time with interactive visualizations and detailed analytical reports.",
            "Access AI-generated dietary recommendations tailored to your risk level and medical history. Receive lifestyle guidance and treatment suggestions from our machine learning models trained on clinical best practices.",
          ]}
          buttons={[{ text: "View Full Analytics", href: "#" }]}
          showBorder={true}
          useInvertedBackground={false}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardThree
          title="Your Health Metrics"
          description="Key indicators monitored in your personal dashboard"
          tag="Live Monitoring"
          metrics={[
            {
              id: "bilirubin",
              icon: TrendingUp,
              title: "Bilirubin Level",
              value: "0.8 mg/dL",
            },
            {
              id: "sgpt",
              icon: CheckCircle,
              title: "SGPT",
              value: "32 U/L",
            },
            {
              id: "albumin",
              icon: Heart,
              title: "Albumin",
              value: "3.8 g/dL",
            },
            {
              id: "risk-score",
              icon: BarChart3,
              title: "Risk Score",
              value: "22%",
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis logoText="LiverLens" columns={footerColumns} />
      </div>
    </ThemeProvider>
  );
}