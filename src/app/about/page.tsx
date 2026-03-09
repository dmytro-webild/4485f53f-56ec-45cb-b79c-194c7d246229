"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import TextSplitAbout from "@/components/sections/about/TextSplitAbout";
import FeatureCardTwentySix from "@/components/sections/feature/FeatureCardTwentySix";
import MetricCardThree from "@/components/sections/metrics/MetricCardThree";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import { ArrowRight, TrendingUp, CheckCircle, Heart, BarChart3 } from "lucide-react";

export default function AboutPage() {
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

      {/* About Section */}
      <div id="about" data-section="about" className="mx-auto px-4 md:px-6">
        <TextSplitAbout
          title="Advanced Liver Cirrhosis Detection"
          description={[
            "Liver cirrhosis, caused by diseases like hepatitis and chronic alcoholism, results in irreversible scarring that impairs liver function. Each injury forms scar tissue, leading to a nodular, uneven liver surface. In India, one in five adults has liver cirrhosis, with the country experiencing the highest number of deaths from chronic liver diseases globally.",
            "Our LiverLens system leverages cutting-edge ensemble machine learning to enable early detection and timely intervention. By combining Gradient Boosting, Random Forest, and XGBoost models through a soft voting classifier, we achieve 92% accuracy in predicting cirrhosis progression while maintaining 91% recall for identifying actual cases.",
            "The platform allows patients to upload medical reports or enter data manually through an intuitive interface. Our AI analyzes this data, predicts cirrhosis risk, and provides visualizations for monitoring. This approach significantly reduces healthcare costs and enhances patient outcomes by preventing disease progression.",
          ]}
          buttons={[
            {
              text: "Explore Features",
              href: "/",
            },
          ]}
          showBorder={true}
          useInvertedBackground={false}
        />
      </div>

      {/* Features Section */}
      <div id="features" data-section="features" className="mx-auto px-4 md:px-6">
        <FeatureCardTwentySix
          title="Comprehensive Healthcare Platform"
          description="Five powerful features designed to transform liver disease management and early detection."
          tag="Platform Features"
          tagIcon={CheckCircle}
          features={[
            {
              title: "AI-Powered Prediction",
              description:
                "Ensemble machine learning model combining Random Forest, XGBoost, and Gradient Boosting for accurate cirrhosis risk assessment with 92% accuracy rate and 0.95 AUC-ROC.",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/advanced-machine-learning-prediction-eng-1773057926885-dd3c59b6.png?_wi=4",
              imageAlt: "AI Prediction Engine",
              buttonIcon: ArrowRight,
              buttonHref: "#",
            },
            {
              title: "Patient Health Dashboard",
              description:
                "Real-time monitoring of liver health metrics, disease progression tracking, historical data visualization, and personalized health insights powered by your medical data.",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/patient-health-dashboard-showing-real-ti-1773057930302-c2ab810f.png?_wi=2",
              imageAlt: "Patient Dashboard",
              buttonIcon: ArrowRight,
              buttonHref: "#",
            },
            {
              title: "Liver Disease Risk Score",
              description:
                "Personalized risk scoring system that calculates your cirrhosis likelihood based on clinical parameters including bilirubin levels, SGPT, SGOT, alkaline phosphatase, and albumin ratios.",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/liver-disease-risk-score-calculation-dis-1773057926769-fafd9b57.png?_wi=4",
              imageAlt: "Risk Score Calculation",
              buttonIcon: ArrowRight,
              buttonHref: "#",
            },
          ]}
          textboxLayout="default"
          useInvertedBackground={true}
          buttonAnimation="slide-up"
        />
      </div>

      {/* Metrics Section */}
      <div id="metrics" data-section="metrics" className="mx-auto px-4 md:px-6">
        <MetricCardThree
          title="Model Performance Metrics"
          description="Industry-leading accuracy in liver cirrhosis prediction validated across diverse patient populations."
          tag="Clinical Validation"
          tagIcon={CheckCircle}
          metrics={[
            {
              id: "accuracy",
              icon: TrendingUp,
              title: "Accuracy",
              value: "92%",
            },
            {
              id: "precision",
              icon: CheckCircle,
              title: "Precision",
              value: "0.89",
            },
            {
              id: "recall",
              icon: Heart,
              title: "Recall",
              value: "0.91",
            },
            {
              id: "auc-roc",
              icon: BarChart3,
              title: "AUC-ROC",
              value: "0.95",
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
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
                  href: "/about",
                },
              ],
            },
            {
              items: [
                {
                  label: "Patient Portal",
                  href: "/dashboard",
                },
                {
                  label: "Doctor Interface",
                  href: "/doctor-interface",
                },
                {
                  label: "Medical Report Upload",
                  href: "/predict",
                },
                {
                  label: "Health Dashboard",
                  href: "/dashboard",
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