import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Calendar, Clock, CheckCircle2 } from "lucide-react";

interface Step {
  number: number;
  icon: React.ReactNode;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    number: 1,
    icon: <Target className="w-8 h-8" />,
    title: "Pick Your Sport",
    description:
      "Choose from basketball, soccer, tennis, volleyball, badminton, squash, and more.",
  },
  {
    number: 2,
    icon: <Calendar className="w-8 h-8" />,
    title: "Choose a Date",
    description:
      "Select any date from tomorrow onwards. The calendar shows all available dates.",
  },
  {
    number: 3,
    icon: <Clock className="w-8 h-8" />,
    title: "Pick Your Time",
    description:
      "Choose your preferred start and end time. Book for 1 hour or the whole day.",
  },
  {
    number: 4,
    icon: <CheckCircle2 className="w-8 h-8" />,
    title: "Book & Confirm",
    description:
      "Select your arena and time slots, review your booking, and confirm. You're all set!",
  },
];

export const HowItWorksSection: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 lg:py-40 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground">
            Booking a sports court is as simple as 1, 2, 3, 4. Follow these
            steps and you'll be playing in no time.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 animate-slide-in-up">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connector Line (hidden on mobile, visible on lg) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute left-[calc(50%+32px)] top-16 w-[calc(100%-64px)] h-1 bg-gradient-to-r from-primary/50 to-primary/0" />
              )}

              {/* Step Card */}
              <Card className="h-full border-2 border-border hover:border-primary transition-colors duration-300 bg-card">
                <CardContent className="p-6 space-y-4">
                  {/* Step Number Circle */}
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground font-bold text-2xl mx-auto">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="flex justify-center text-primary">
                    {step.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-center text-foreground">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-center text-muted-foreground">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Mobile Timeline (visible only on mobile) */}
        <div className="lg:hidden mt-12 space-y-6">
          {steps.map((step, index) => (
            <div key={step.number} className="flex gap-4">
              {/* Timeline */}
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                  {step.number}
                </div>
                {index < steps.length - 1 && (
                  <div className="w-1 h-12 bg-primary/30 mt-2" />
                )}
              </div>

              {/* Content */}
              <div className="pb-8">
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
