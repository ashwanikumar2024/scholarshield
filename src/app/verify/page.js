"use client";

import { useState } from "react";
import VerificationForm from "@/components/VerificationForm";
import RiskResult from "@/components/RiskResult";
import Logo from "@/components/Logo";
import { RotateCcw } from "lucide-react";

// Rule-based scam check (educational demo, not official verification)
function verifyScholarship(formData) {
  const issues = [];
  let score = 0;

  const { scholarshipName, organizationName, websiteURL, description } = formData;
  const allText = `${scholarshipName} ${organizationName} ${description}`.toLowerCase();

  if (!organizationName.trim()) {
    issues.push({
      icon: "🏢",
      title: "No Organization Name Provided",
      explanation:
        "Legitimate scholarships always have a named, verifiable organization behind them. Missing organization info is a red flag.",
    });
    score += 3;
  }

  if (!websiteURL.trim()) {
    issues.push({
      icon: "🌐",
      title: "No Website URL Provided",
      explanation:
        "Reputable scholarship providers have official websites. The lack of a website makes verification difficult.",
    });
    score += 2;
  }

  if (websiteURL.trim()) {
    const urlPattern = /^https?:\/\/.+\..+/;
    if (!urlPattern.test(websiteURL.trim())) {
      issues.push({
        icon: "❌",
        title: "Invalid Website URL Format",
        explanation:
          'The URL does not appear to be valid. A proper URL should start with "http://" or "https://" followed by a domain name.',
      });
      score += 2;
    }
  }

  const paymentWords = [
    "registration fee",
    "processing fee",
    "security deposit",
    "application fee",
    "admin fee",
    "administrative fee",
    "handling fee",
    "transfer fee",
    "pay to apply",
    "fee required",
  ];

  const foundPaymentWords = paymentWords.filter((word) => allText.includes(word));
  if (foundPaymentWords.length > 0) {
    issues.push({
      icon: "💳",
      title: "Payment Required to Apply",
      explanation: `Suspicious payment-related terms detected: "${foundPaymentWords.join('", "')}". Legitimate scholarships NEVER charge fees to apply.`,
    });
    score += 4;
  }

  const guaranteeWords = [
    "guaranteed scholarship",
    "guaranteed award",
    "you have been selected",
    "you are selected",
    "automatically selected",
    "pre-approved",
    "you are a winner",
    "congratulations you won",
    "no need to apply",
  ];

  const foundGuaranteeWords = guaranteeWords.filter((word) => allText.includes(word));
  if (foundGuaranteeWords.length > 0) {
    issues.push({
      icon: "🏆",
      title: "Guaranteed Award Claims",
      explanation: `Suspicious language detected: "${foundGuaranteeWords.join('", "')}". No scholarship can truly guarantee an award without a proper selection process.`,
    });
    score += 3;
  }

  const urgencyWords = [
    "act now",
    "limited time",
    "expires soon",
    "respond immediately",
    "urgent",
    "last chance",
    "claim now",
    "don't miss out",
    "right now",
  ];

  const foundUrgencyWords = urgencyWords.filter((word) => allText.includes(word));
  if (foundUrgencyWords.length > 0) {
    issues.push({
      icon: "⏰",
      title: "Urgency / Pressure Tactics",
      explanation: `Pressure language detected: "${foundUrgencyWords.join('", "')}". Scammers use urgency to prevent you from doing proper research.`,
    });
    score += 2;
  }

  const personalInfoWords = [
    "social security",
    "ssn",
    "bank account",
    "credit card",
    "debit card",
    "routing number",
    "wire transfer",
    "western union",
    "moneygram",
  ];

  const foundPersonalInfo = personalInfoWords.filter((word) => allText.includes(word));
  if (foundPersonalInfo.length > 0) {
    issues.push({
      icon: "🔐",
      title: "Sensitive Information Requested",
      explanation: `Dangerous request detected: "${foundPersonalInfo.join('", "')}". Never share bank details or SSN with unknown scholarship providers.`,
    });
    score += 4;
  }

  // Map total risk score to Low (0), Medium (1-3), or High (4+)
  let riskLevel;
  if (score === 0) {
    riskLevel = "low";
  } else if (score <= 3) {
    riskLevel = "medium";
  } else {
    riskLevel = "high";
  }

  const baseRecommendations = [
    "Always verify scholarships on the official National Scholarship Portal (scholarships.gov.in).",
    "Contact your college's financial aid/scholarship cell to cross-check the scholarship.",
    "Check the organization on official government websites (gov.in domains are reliable).",
    "Legitimate government scholarships in India NEVER charge any application fee.",
    "Scholarship amounts are transferred directly via DBT to your Aadhaar-linked bank account.",
  ];

  const highRiskRecommendations = [
    "Do NOT apply to this scholarship without thorough verification.",
    "Report fraud to the National Cyber Crime Reporting Portal (cybercrime.gov.in).",
    "Alert your institution's scholarship coordinator about this suspicious listing.",
  ];

  const recommendations =
    riskLevel === "high"
      ? [...highRiskRecommendations, ...baseRecommendations]
      : baseRecommendations;

  return {
    riskLevel,
    score: Math.min(score, 10),
    issues,
    recommendations,
  };
}

export default function VerifyPage() {
  const [result, setResult] = useState(null);
  const [verifiedName, setVerifiedName] = useState("");

  const handleVerify = (formData) => {
    const verificationResult = verifyScholarship(formData);
    setResult(verificationResult);
    setVerifiedName(formData.scholarshipName);

    setTimeout(() => {
      document.getElementById("result-section")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleReset = () => {
    setResult(null);
    setVerifiedName("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <div className="text-center mb-10">
        <div className="flex justify-center mb-4">
          <Logo size={56} />
        </div>
        <h1 className="text-3xl font-bold text-[#172554] mb-3">Verify a Scholarship</h1>
        <p className="text-slate-500 max-w-xl mx-auto">
          Enter scholarship details to check for suspicious patterns. This is a simple
          rule-based educational tool — not official verification.
        </p>
      </div>

      {!result ? (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-8">
          <VerificationForm onVerify={handleVerify} />
        </div>
      ) : (
        <div id="result-section">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-8 mb-6">
            <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
              <div>
                <p className="text-slate-500 text-sm">Verification results for:</p>
                <h2 className="font-bold text-slate-800 text-lg">{verifiedName || "Scholarship"}</h2>
              </div>
              <button
                onClick={handleReset}
                className="flex items-center gap-2 text-sm text-slate-600 border border-slate-200 px-4 py-2 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <RotateCcw size={16} />
                Verify Another
              </button>
            </div>

            <RiskResult result={result} />
          </div>
        </div>
      )}

      <div className="bg-blue-50 rounded-2xl border border-blue-200 p-6 mt-8">
        <h3 className="font-bold text-blue-800 mb-4">📖 How This Tool Works</h3>
        <p className="text-blue-700 text-sm mb-3 leading-relaxed">
          This is a <strong>rule-based educational demonstration</strong>. It scans the text you
          provide and looks for predefined suspicious patterns. This is <strong>NOT</strong> connected
          to any database, government system, or AI.
        </p>
        <div className="space-y-2">
          {[
            "Checks for payment demands (registration fees, processing fees)",
            "Looks for guaranteed award language",
            "Detects urgency/pressure tactics",
            "Checks for missing organization or website information",
            "Identifies requests for sensitive personal information",
          ].map((check, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-blue-700">
              <span className="text-blue-500">✓</span>
              {check}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
