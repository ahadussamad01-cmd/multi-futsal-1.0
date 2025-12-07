import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    id: "1",
    question: "How do I book a court?",
    answer:
      "Simply select your sport, choose a date, pick your preferred time range, and select from available arenas. Review your booking and confirm. It takes just 4 steps!",
  },
  {
    id: "2",
    question: "Can I cancel or reschedule my booking?",
    answer:
      "Yes! You can cancel or reschedule bookings up to 24 hours before the scheduled time. A refund will be processed within 3-5 business days.",
  },
  {
    id: "3",
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards (Visa, Mastercard, Amex), digital wallets (Apple Pay, Google Pay), and bank transfers. All transactions are secure and encrypted.",
  },
  {
    id: "4",
    question: "How far in advance can I book a court?",
    answer:
      "You can book courts up to 90 days in advance. This gives you plenty of time to plan your games and ensure availability.",
  },
  {
    id: "5",
    question: "Are there group discounts available?",
    answer:
      "Absolutely! We offer special discounts for group bookings (5+ slots). Contact our support team at support@sportsbooking.com for a custom quote.",
  },
  {
    id: "6",
    question: "What if I need to book multiple time slots?",
    answer:
      "Our platform allows you to select multiple consecutive time slots during the booking process. You can book back-to-back slots to have longer playing time.",
  },
  {
    id: "7",
    question: "Is there a minimum booking duration?",
    answer:
      "No! You can book courts for as little as 1 hour. There's no minimum, so you can book exactly what you need.",
  },
  {
    id: "8",
    question: "How do I get customer support?",
    answer:
      "You can reach our support team via email (support@sportsbooking.com), live chat on our website, or call us at 1-800-SPORTS-1. We're available 24/7.",
  },
];

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string>(faqItems[0].id);

  const toggleItem = (id: string) => {
    setOpenId(openId === id ? "" : id);
  };

  return (
    <section className="py-24 sm:py-32 lg:py-40 bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Can't find what you're looking for? Contact our support team.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4 animate-slide-in-up">
          {faqItems.map((item) => (
            <div
              key={item.id}
              className="border border-border rounded-lg overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => toggleItem(item.id)}
                className="w-full px-6 py-4 sm:px-8 sm:py-5 flex items-center justify-between bg-card hover:bg-muted/50 transition-colors duration-300 text-left"
              >
                <h3 className="text-lg sm:text-lg font-semibold text-foreground pr-4">
                  {item.question}
                </h3>
                <ChevronDown
                  className={cn(
                    "w-5 h-5 text-primary transition-transform duration-300 flex-shrink-0",
                    openId === item.id ? "transform rotate-180" : "",
                  )}
                />
              </button>

              {/* Answer - Animated Expand/Collapse */}
              <div
                className={cn(
                  "overflow-hidden transition-all duration-300",
                  openId === item.id ? "max-h-96" : "max-h-0",
                )}
              >
                <div className="px-6 py-4 sm:px-8 sm:py-5 bg-muted/50 border-t border-border">
                  <p className="text-muted-foreground leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-4">
            Still have questions? We're here to help!
          </p>
          <a
            href="mailto:support@sportsbooking.com"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors duration-300"
          >
            Contact Support
          </a>
        </div>
      </div>
    </section>
  );
};
