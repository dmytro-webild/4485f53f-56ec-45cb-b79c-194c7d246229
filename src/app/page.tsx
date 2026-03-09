"use client";

import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroBillboardGallery from "@/components/sections/hero/HeroBillboardGallery";
import FeatureCardTwentySix from "@/components/sections/feature/FeatureCardTwentySix";
import TextSplitAbout from "@/components/sections/about/TextSplitAbout";
import MetricCardThree from "@/components/sections/metrics/MetricCardThree";
import TestimonialCardSix from "@/components/sections/testimonial/TestimonialCardSix";
import PricingCardTwo from "@/components/sections/pricing/PricingCardTwo";
import FaqSplitMedia from "@/components/sections/faq/FaqSplitMedia";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import Link from "next/link";
import {
  Zap,
  CheckCircle,
  ArrowRight,
  Award,
  Star,
  Sparkles,
  HelpCircle,
  TrendingUp,
  Heart,
  BarChart3,
} from "lucide-react";

export default function HomePage() {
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

      {/* Hero Section */}
      <div id="hero" data-section="hero">
        <HeroBillboardGallery
          title="Advanced Liver Cirrhosis Prediction System"
          description="Leveraging ensemble machine learning to detect liver cirrhosis early. Our AI-powered platform combines Random Forest, XGBoost, and Gradient Boosting for 92% accuracy in predicting cirrhosis progression. Empower healthcare providers and patients with actionable insights."
          background={{ variant: "aurora" }}
          tag="AI-Driven Healthcare"
          tagIcon={Zap}
          tagAnimation="slide-up"
          buttons={[
            {
              text: "Start Free Prediction",
              href: "/predict",
            },
            {
              text: "Learn More",
              href: "#features",
            },
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            {
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/modern-medical-dashboard-interface-for-l-1773057928692-5d93d9a3.png?_wi=1",
              imageAlt: "LiverLens Dashboard Interface",
            },
            {
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/advanced-health-analytics-visualization--1773057929959-018bebe5.png?_wi=1",
              imageAlt: "Real-time Health Analytics",
            },
            {
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/medical-report-document-with-patient-dat-1773057927878-6f66422b.png?_wi=1",
              imageAlt: "Medical Report Analysis",
            },
            {
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/ai-powered-prediction-results-screen-sho-1773057927225-c39384bf.png?_wi=1",
              imageAlt: "AI Prediction Results",
            },
            {
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/personalized-health-recommendations-inte-1773057927237-a0b64ab0.png?_wi=1",
              imageAlt: "Personalized Health Recommendations",
            },
          ]}
          mediaAnimation="blur-reveal"
          useInvertedBackground={false}
        />
      </div>

      {/* Features Section */}
      <div id="features" data-section="features">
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
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/advanced-machine-learning-prediction-eng-1773057926885-dd3c59b6.png?_wi=1",
              imageAlt: "AI Prediction Engine",
              buttonIcon: ArrowRight,
              buttonHref: "#",
            },
            {
              title: "Patient Health Dashboard",
              description:
                "Real-time monitoring of liver health metrics, disease progression tracking, historical data visualization, and personalized health insights powered by your medical data.",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/patient-health-dashboard-showing-real-ti-1773057930302-c2ab810f.png?_wi=1",
              imageAlt: "Patient Dashboard",
              buttonIcon: ArrowRight,
              buttonHref: "#",
            },
            {
              title: "Liver Disease Risk Score",
              description:
                "Personalized risk scoring system that calculates your cirrhosis likelihood based on clinical parameters including bilirubin levels, SGPT, SGOT, alkaline phosphatase, and albumin ratios.",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/liver-disease-risk-score-calculation-dis-1773057926769-fafd9b57.png?_wi=1",
              imageAlt: "Risk Score Calculation",
              buttonIcon: ArrowRight,
              buttonHref: "#",
            },
            {
              title: "Diet Recommendation Engine",
              description:
                "AI-generated personalized dietary guidance for liver health optimization. Specific nutrition plans tailored to your risk level, medical history, and disease stage for liver disease management.",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/personalized-diet-recommendations-interf-1773057929700-0f0e140b.png",
              imageAlt: "Diet Recommendations",
              buttonIcon: ArrowRight,
              buttonHref: "#",
            },
            {
              title: "Doctor Interface",
              description:
                "Clinical-grade interface for healthcare providers to review patient data, access predictions, generate detailed medical reports, and collaborate on treatment plans with full analytical support.",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/doctor-interface-portal-showing-patient--1773057929534-04cd7a76.png?_wi=1",
              imageAlt: "Doctor Portal",
              buttonIcon: ArrowRight,
              buttonHref: "#",
            },
            {
              title: "Medical Report Upload",
              description:
                "OCR-powered medical report analysis. Upload patient documents for automatic data extraction. Pytesseract processes images and extracts clinical values with high accuracy.",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/advanced-machine-learning-prediction-eng-1773057926885-dd3c59b6.png?_wi=2",
              imageAlt: "Medical Report Upload",
              buttonIcon: ArrowRight,
              buttonHref: "#",
            },
          ]}
          textboxLayout="default"
          useInvertedBackground={true}
          buttonAnimation="slide-up"
        />
      </div>

      {/* About Section */}
      <div id="about" data-section="about">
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
              href: "#features",
            },
          ]}
          showBorder={true}
          useInvertedBackground={false}
        />
      </div>

      {/* Metrics Section */}
      <div id="metrics" data-section="metrics">
        <MetricCardThree
          title="Model Performance Metrics"
          description="Industry-leading accuracy in liver cirrhosis prediction validated across diverse patient populations."
          tag="Clinical Validation"
          tagIcon={Award}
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

      {/* Testimonials Section */}
      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSix
          title="Trusted by Healthcare Professionals"
          description="Hear from doctors and patients who have benefited from LiverLens early detection and monitoring capabilities."
          tag="Patient Success Stories"
          tagIcon={Star}
          testimonials={[
            {
              id: "1",
              name: "Dr. Rajesh Kumar",
              handle: "Hepatology Specialist",
              testimonial:
                "LiverLens has revolutionized how I screen for cirrhosis. The 92% accuracy and quick results enable me to intervene earlier, dramatically improving patient outcomes.",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/professional-portrait-of-an-indian-male--1773057926142-eaa854ed.png",
              imageAlt: "Dr. Rajesh Kumar",
            },
            {
              id: "2",
              name: "Priya Sharma",
              handle: "Patient, Mumbai",
              testimonial:
                "The personalized diet recommendations and risk score tracking gave me clear direction on managing my liver health. The dashboard makes monitoring so easy.",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/portrait-of-an-indian-woman-in-her-40s-i-1773057926565-3f6107fe.png",
              imageAlt: "Priya Sharma",
            },
            {
              id: "3",
              name: "Dr. Anil Patel",
              handle: "General Practitioner",
              testimonial:
                "The doctor interface is intuitive and comprehensive. I can review patient data, access AI predictions, and generate detailed reports in minutes. Highly recommended for any clinic.",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/professional-portrait-of-an-indian-male--1773057928123-20e7bb89.png",
              imageAlt: "Dr. Anil Patel",
            },
            {
              id: "4",
              name: "Vikram Singh",
              handle: "Patient, Delhi",
              testimonial:
                "Early detection through LiverLens helped catch my cirrhosis at stage 1. Combined with the diet recommendations, my liver function tests have improved significantly.",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/portrait-of-an-indian-male-in-his-50s-in-1773057928521-11a13a81.png",
              imageAlt: "Vikram Singh",
            },
            {
              id: "5",
              name: "Dr. Meera Iyer",
              handle: "Hospital Administrator",
              testimonial:
                "Implementing LiverLens across our hospital reduced diagnosis time by 40% and improved patient satisfaction scores. The ROI has been exceptional.",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/professional-portrait-of-an-indian-femal-1773057926236-ae035876.png",
              imageAlt: "Dr. Meera Iyer",
            },
            {
              id: "6",
              name: "Anjali Desai",
              handle: "Patient, Bangalore",
              testimonial:
                "I appreciate how the system explains my risk score in simple terms. The actionable recommendations make me feel empowered in managing my health.",
              imageSrc:
                "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/portrait-of-an-indian-woman-in-her-30s-i-1773057926730-ec4f1c8e.png",
              imageAlt: "Anjali Desai",
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          speed={40}
        />
      </div>

      {/* Pricing Section */}
      <div id="pricing" data-section="pricing">
        <PricingCardTwo
          title="Simple, Transparent Pricing"
          description="Choose the perfect plan for your healthcare needs. All plans include our core AI prediction engine and comprehensive dashboard."
          tag="For Every Healthcare Setting"
          tagIcon={Sparkles}
          plans={[
            {
              id: "patient",
              badge: "Personal Health Tracking",
              badgeIcon: undefined,
              price: "₹499/month",
              subtitle: "Perfect for individuals monitoring liver health",
              buttons: [
                {
                  text: "Start Free Trial",
                  href: "/predict",
                },
                {
                  text: "Learn More",
                  href: "#",
                },
              ],
              features: [
                "AI-powered prediction model",
                "Personal health dashboard",
                "Risk score calculation",
                "Personalized diet recommendations",
                "Monthly health reports",
                "Email support",
              ],
            },
            {
              id: "clinic",
              badge: "Clinic Professional",
              badgeIcon: undefined,
              price: "₹4,999/month",
              subtitle: "Ideal for small clinics and practices",
              buttons: [
                {
                  text: "Get Started",
                  href: "/predict",
                },
                {
                  text: "Contact Sales",
                  href: "#",
                },
              ],
              features: [
                "Everything in Personal",
                "Doctor interface with analytics",
                "Patient management system",
                "Medical report OCR upload",
                "Batch analysis for 50+ patients",
                "Priority email & phone support",
                "Monthly performance reports",
              ],
            },
            {
              id: "hospital",
              badge: "Enterprise Solution",
              badgeIcon: undefined,
              price: "Custom",
              subtitle: "For hospitals and large health networks",
              buttons: [
                {
                  text: "Request Demo",
                  href: "#",
                },
                {
                  text: "Enterprise Sales",
                  href: "#",
                },
              ],
              features: [
                "Everything in Clinic",
                "Unlimited patient capacity",
                "Multi-department access",
                "Advanced analytics dashboard",
                "API integration",
                "Dedicated account manager",
                "24/7 priority support",
                "Custom model training",
              ],
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      {/* FAQ Section */}
      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Frequently Asked Questions"
          description="Get answers to common questions about LiverLens, our prediction model, and how to use our platform."
          tag="Support Center"
          tagIcon={HelpCircle}
          faqs={[
            {
              id: "how-accurate",
              title: "How accurate is the LiverLens prediction model?",
              content:
                "Our ensemble machine learning model achieves 92% accuracy with 0.95 AUC-ROC score. The model combines Random Forest, XGBoost, and Gradient Boosting using soft voting for optimal decision-making. It correctly identifies 91% of actual cirrhosis cases (recall) with 89% precision in predictions.",
            },
            {
              id: "data-safety",
              title: "How is my medical data protected?",
              content:
                "We implement hospital-grade encryption (AES-256) for all data in transit and at rest. Our system complies with HIPAA and Indian healthcare data protection regulations. All personal and medical information is stored securely on FIPS 140-2 compliant servers with regular security audits.",
            },
            {
              id: "report-upload",
              title: "What medical reports can I upload?",
              content:
                "You can upload PDFs, JPEGs, and PNGs of laboratory reports containing liver function test results. Our OCR technology extracts values for: Total Bilirubin, Direct Bilirubin, SGPT, SGOT, Alkaline Phosphatase, Total Proteins, Albumin, and Albumin-to-Globulin ratio.",
            },
            {
              id: "doctor-access",
              title: "How do doctors use the doctor interface?",
              content:
                "Doctors can view comprehensive patient analytics, access AI predictions, review historical data trends, generate detailed medical reports, and track multiple patients. The interface provides clinical decision support with evidence-based recommendations for treatment planning.",
            },
            {
              id: "diet-recommendations",
              title: "Are the diet recommendations personalized?",
              content:
                "Yes. Our AI generates personalized nutrition plans based on your risk score, current liver health metrics, disease stage, and medical history. Recommendations change as your health metrics improve, providing dynamic guidance for optimal liver health management.",
            },
            {
              id: "risk-score",
              title: "What does my liver disease risk score mean?",
              content:
                "Your risk score (0-100) represents your likelihood of developing cirrhosis based on clinical parameters. Scores are categorized as: Low (0-33), Moderate (34-66), and High (67-100). The score updates monthly and serves as a monitoring tool for disease progression.",
            },
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AhvLt5rA8GkYKEkQb2lL8llyO9/medical-data-security-and-protection-vis-1773057926531-f7f556ff.png"
          imageAlt="Medical Data Security"
          mediaPosition="left"
          mediaAnimation="slide-up"
          faqsAnimation="slide-up"
          textboxLayout="default"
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