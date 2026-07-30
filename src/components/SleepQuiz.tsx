"use client";

import React, { useState } from "react";
import { products, Product } from "@/lib/products";
import AddToCartButton from "./AddToCartButton";
import WhatsAppCTA from "./WhatsAppCTA";
import { useIsClient } from "@/lib/cart-store";

interface Question {
  id: string;
  text: string;
  subtitle: string;
  options: {
    label: string;
    value: string;
    description: string;
  }[];
}

const quizQuestions: Question[] = [
  {
    id: "position",
    text: "What is your primary sleeping or resting position?",
    subtitle: "Select the position you spend most of your resting hours in.",
    options: [
      { label: "Side Sleeping", value: "side", description: "Requires shoulder height clearance & cervical alignment." },
      { label: "Back Sleeping", value: "back", description: "Requires neck curve support and head cradling." },
      { label: "Stomach Sleeping", value: "stomach", description: "Requires low profile, thin support to avoid neck strain." },
      { label: "Traveling / On the Move", value: "travel", description: "Requires 360-degree support in upright seats." },
    ],
  },
  {
    id: "discomfort",
    text: "Do you experience any specific discomfort or pain?",
    subtitle: "Select the area that needs targeted relief.",
    options: [
      { label: "Neck Pain & Stiffness", value: "neck", description: "Needs contoured orthopedic cervical support." },
      { label: "Lower Back / Tailbone Pain", value: "back-pain", description: "Needs pressure-relieving coccyx seat pads or backrests." },
      { label: "Snoring / Restless Nights", value: "snoring", description: "Needs elevated airways or cooling ventilation." },
      { label: "None / General Comfort", value: "general", description: "Needs premium soft textures and high-loop materials." },
    ],
  },
  {
    id: "userType",
    text: "Who is this comfort solution for?",
    subtitle: "We size our products based on the user's profile and use case.",
    options: [
      { label: "Adult (Home Comfort)", value: "adult-home", description: "Standard sizing for bedrooms and desks." },
      { label: "Adult (Car / Driving)", value: "adult-car", description: "Specialized headrests and slim back lumbar cushions." },
      { label: "Children & Toddlers", value: "kids", description: "Hypoallergenic, low-loft pillows for spinal development." },
    ],
  },
];

export default function SleepQuiz() {
  const isClient = useIsClient();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [recommendedProduct, setRecommendedProduct] = useState<Product | null>(null);

  const handleOptionSelect = (questionId: string, optionValue: string) => {
    const updatedAnswers = { ...answers, [questionId]: optionValue };
    setAnswers(updatedAnswers);

    if (currentStep < quizQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate recommendation
      const recommendation = calculateRecommendation(updatedAnswers);
      setRecommendedProduct(recommendation);
      setCurrentStep(quizQuestions.length); // Step to results
    }
  };

  const calculateRecommendation = (finalAnswers: Record<string, string>): Product => {
    // 1. Kids check
    if (finalAnswers.userType === "kids") {
      const kidsProducts = products.filter((p) => p.categorySlug === "kids-pillows");
      return kidsProducts.find((p) => p.slug === "kids-contour-pillow") || kidsProducts[0];
    }

    // 2. Car check
    if (finalAnswers.userType === "adult-car") {
      const carProducts = products.filter((p) => p.categorySlug === "car-headrest-backrest");
      if (finalAnswers.discomfort === "back-pain") {
        return carProducts.find((p) => p.slug === "slim-backrest-car-lumbar") || carProducts[0];
      }
      return carProducts.find((p) => p.slug === "dextra-shape-car-cushion") || carProducts[0];
    }

    // 3. Travel check
    if (finalAnswers.position === "travel") {
      const travelProducts = products.filter((p) => p.categorySlug === "travel-neck-pillows");
      if (finalAnswers.discomfort === "neck") {
        return travelProducts.find((p) => p.slug === "high-neck-travel-pillow") || travelProducts[0];
      }
      return travelProducts.find((p) => p.slug === "u-shape-travel-pillow") || travelProducts[0];
    }

    // 4. Orthopedic checks
    if (finalAnswers.discomfort === "back-pain") {
      const orthoProducts = products.filter((p) => p.categorySlug === "orthopedic-cushions");
      return orthoProducts.find((p) => p.slug === "coccyx-cushion-u-shape") || orthoProducts[0];
    }

    // 5. Pillow checks based on sleeping position
    const pillows = products.filter((p) => p.categorySlug === "memory-foam-pillows");
    if (finalAnswers.position === "stomach") {
      return pillows.find((p) => p.slug === "memory-foam-thin-pillow") || pillows[0];
    }

    if (finalAnswers.discomfort === "snoring") {
      return pillows.find((p) => p.slug === "memory-foam-anti-snore-pillow") || pillows[0];
    }

    if (finalAnswers.position === "side" || finalAnswers.discomfort === "neck") {
      return pillows.find((p) => p.slug === "contour-memory-foam-pillow") || pillows[0];
    }

    // Default return regular pillow
    return pillows.find((p) => p.slug === "regular-memory-foam-pillow") || pillows[0];
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers({});
    setRecommendedProduct(null);
  };

  const activeQuestion = quizQuestions[currentStep];

  // Formatting WhatsApp text
  const sizeSpec = recommendedProduct?.sizes && recommendedProduct.sizes.length > 0 ? recommendedProduct.sizes[0] : "Standard";
  const whatsappText = recommendedProduct
    ? `Hello Quill Rest! I completed your Sleep Assessment Guide. Based on my responses (Position: ${answers.position}, Relief: ${answers.discomfort}, Profile: ${answers.userType}), I was recommended the "${recommendedProduct.name}". I would like to place an inquiry for this item.`
    : "";

  return (
    <div className="bg-neutral-light border border-neutral-dark/10 p-6 sm:p-10 max-w-4xl mx-auto">
      <div className="space-y-6">
        {/* Quiz Steps */}
        {currentStep < quizQuestions.length ? (
          <div className="space-y-8">
            {/* Header info */}
            <div className="space-y-2 text-center md:text-left">
              <div className="flex justify-between items-center text-xs uppercase tracking-widest font-sans font-bold text-primary">
                <span>Pillow & Comfort Finder</span>
                <span>Question {currentStep + 1} of {quizQuestions.length}</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-neutral-dark tracking-tight leading-tight">
                {activeQuestion.text}
              </h3>
              <p className="font-sans text-xs sm:text-sm text-neutral-dark/60">
                {activeQuestion.subtitle}
              </p>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-[3px] bg-neutral-dark/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-500 ease-out"
                style={{ width: `${((currentStep + 1) / quizQuestions.length) * 100}%` }}
              />
            </div>

            {/* Options grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {activeQuestion.options.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleOptionSelect(activeQuestion.id, opt.value)}
                  className="group p-5 text-left border border-neutral-dark/10 bg-white hover:border-primary transition-all duration-300 rounded-none cursor-pointer flex flex-col justify-between space-y-2 hover:shadow-xs active:scale-98"
                >
                  <span className="font-serif text-lg font-bold text-neutral-dark group-hover:text-primary transition-colors">
                    {opt.label}
                  </span>
                  <span className="font-sans text-xs text-neutral-dark/60 leading-normal">
                    {opt.description}
                  </span>
                </button>
              ))}
            </div>

            {currentStep > 0 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                className="font-sans text-xs uppercase tracking-wider font-bold text-neutral-dark/60 hover:text-neutral-dark transition-colors cursor-pointer"
              >
                ← Back to previous question
              </button>
            )}
          </div>
        ) : (
          /* Results Step */
          recommendedProduct && (
            <div className="space-y-8 animate-fadeIn">
              <div className="text-center space-y-2">
                <span className="text-xs uppercase tracking-widest font-bold font-sans text-primary">
                  Assessment Complete
                </span>
                <h3 className="font-serif text-3xl font-extrabold text-neutral-dark tracking-tight">
                  Your Recommended Comfort Solution
                </h3>
                <p className="font-sans text-xs text-neutral-dark/60">
                  Based on your sleep pattern and posture profile, we recommend:
                </p>
              </div>

              {/* Product Match Card */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center border-y border-neutral-dark/10 py-8 bg-white/40">
                {/* Product Image */}
                <div className="aspect-square w-full max-w-sm mx-auto overflow-hidden border border-neutral-dark/10 bg-neutral-light relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={recommendedProduct.image}
                    alt={recommendedProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Recommendation Details */}
                <div className="space-y-5">
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-widest font-sans bg-primary/10 text-primary px-2.5 py-0.5 font-bold">
                      Optimal Posture Fit
                    </span>
                    <h4 className="font-serif text-2xl font-bold text-neutral-dark">
                      {recommendedProduct.name}
                    </h4>
                    <p className="font-serif text-base italic text-primary font-medium">
                      Enquire for price
                    </p>
                  </div>

                  <p className="font-sans text-xs sm:text-sm text-neutral-dark/70 leading-relaxed">
                    {recommendedProduct.description}
                  </p>

                  <div className="w-full h-[1px] bg-neutral-dark/10" />

                  {/* Recommendations parameters */}
                  <div className="grid grid-cols-2 gap-4 text-xs font-sans text-neutral-dark/60">
                    <div>
                      <span className="font-bold uppercase tracking-wider block text-[10px] text-neutral-dark/40">Recommended Size</span>
                      <span className="text-neutral-dark mt-0.5 block">{sizeSpec}</span>
                    </div>
                    <div>
                      <span className="font-bold uppercase tracking-wider block text-[10px] text-neutral-dark/40">Benefit Sized</span>
                      <span className="text-neutral-dark mt-0.5 block">Joint & Muscle Decompression</span>
                    </div>
                  </div>

                  {/* Actions */}
                  {isClient && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <AddToCartButton
                        product={recommendedProduct}
                        selectedSize={sizeSpec}
                        className="w-full font-bold"
                      />
                      <WhatsAppCTA
                        message={whatsappText}
                        className="w-full text-center font-bold"
                        variant="accent"
                      >
                        Enquire via WhatsApp
                      </WhatsAppCTA>
                    </div>
                  )}
                </div>
              </div>

              {/* Reset action */}
              <div className="text-center pt-2">
                <button
                  onClick={resetQuiz}
                  className="font-sans text-xs uppercase tracking-widest font-bold text-primary hover:underline cursor-pointer"
                >
                  Restart Assessment Guide
                </button>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
