"use client";

import { MinusIcon, PlusIcon } from "@/icons/icons";
import { useState } from "react";

// Define the FAQ item type
interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export default function FaqAccordion() {
  const [activeItem, setActiveItem] = useState<number | null>(1);

  // FAQ data
  const faqItems: FAQItem[] = [
    {
      id: 1,
      question: "Is YTVoidMode completely free?",
      answer:
        "Yes, YTVoidMode is 100% free to use. There are no hidden subscription fees, in-app purchases, or premium tiers. It's a tool built for people who want to focus.",
    },
    {
      id: 2,
      question: "Does YTVoidMode track my data?",
      answer:
        "No. Your privacy is our top priority. All data, settings, and focus profiles are stored locally in your browser. We have zero tracking, zero telemetry, and no cloud dependency.",
    },
    {
      id: 3,
      question: "Does it work without an internet connection?",
      answer:
        "Absolutely. Once you install the extension, it works 100% offline. YTVoidMode relies purely on native browser APIs to block websites and remove distracting layouts.",
    },
    {
      id: 4,
      question: "Can I use it on other websites besides YouTube?",
      answer:
        "Yes! While YTVoidMode has specialized cleanup features for YouTube (removing shorts, recommendations, and comments), it is a full-featured website blocker for any domain.",
    },
    {
      id: 5,
      question: "What are Focus Profiles?",
      answer:
        "Focus Profiles allow you to create distinct lists of blocked sites for different contexts. For example, you can create a 'Coding' profile that blocks social media but allows documentation sites, and a 'Reading' profile that blocks everything except your current article.",
    },
  ];

  const toggleItem = (itemId: number) => {
    setActiveItem(activeItem === itemId ? null : itemId);
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <section id="faq" className="py-14 md:py-28 dark:bg-[#171f2e]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="wrapper">
        <div className="max-w-2xl mx-auto mb-12 text-center">
          <h2 className="mb-3 font-bold text-center text-gray-800 text-3xl dark:text-white/90 md:text-title-lg">
            Frequently Asked Questions
          </h2>
          <p className="max-w-md mx-auto leading-6 text-gray-500 dark:text-gray-400">
            Answered all frequently asked questions, Still confused? feel free
            contact with us
          </p>
        </div>
        <div className="max-w-[600px] mx-auto">
          <div className="space-y-4">
            {faqItems.map((item) => (
              <FAQItem
                key={item.id}
                item={item}
                isActive={activeItem === item.id}
                onToggle={() => toggleItem(item.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// FAQ Item Component
function FAQItem({
  item,
  isActive,
  onToggle,
}: {
  item: FAQItem;
  isActive: boolean;
  onToggle: () => void;
}) {
  const answerId = `faq-answer-${item.id}`;

  return (
    <div className="pb-5 border-b border-gray-200 dark:border-gray-800">
      <button
        type="button"
        className="flex items-center justify-between w-full text-left"
        onClick={onToggle}
        aria-expanded={isActive}
        aria-controls={answerId}
      >
        <span className="text-lg font-medium text-gray-800 dark:text-white/90">
          {item.question}
        </span>
        <span className="flex-shrink-0 ml-6">
          {isActive ? <MinusIcon /> : <PlusIcon />}
        </span>
      </button>
      {isActive && (
        <div id={answerId} className="mt-5" role="region" aria-labelledby={`faq-question-${item.id}`}>
          <p id={`faq-question-${item.id}`} className="sr-only">
            {item.question}
          </p>
          <p className="text-base leading-7 text-gray-500 dark:text-gray-400">
            {item.answer}
          </p>
        </div>
      )}
    </div>
  );
}
