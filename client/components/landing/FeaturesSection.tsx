import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Activity,
  Clock,
  Zap,
  DollarSign,
  Users,
  Headphones,
} from "lucide-react";

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: <Activity className="w-8 h-8 text-primary" />,
    title: "Multiple Sports",
    description:
      "Basketball, Soccer, Tennis, Volleyball, Badminton, Squash, and more. Find your favorite sport.",
  },
  {
    icon: <Clock className="w-8 h-8 text-secondary" />,
    title: "Real-Time Availability",
    description:
      "See available courts instantly. No waiting, no guesswork. Book the moment you're ready.",
  },
  {
    icon: <Zap className="w-8 h-8 text-accent" />,
    title: "Easy Booking",
    description:
      "Book in just 4 simple steps. Pick sport, date, time, and confirm. That's it!",
  },
  {
    icon: <DollarSign className="w-8 h-8 text-primary" />,
    title: "Competitive Pricing",
    description:
      "Best rates in the city with transparent pricing. No hidden fees, no surprises.",
  },
  {
    icon: <Users className="w-8 h-8 text-secondary" />,
    title: "Flexible Scheduling",
    description:
      "Book any time range you want, from 1 hour to all day. Your schedule, your rules.",
  },
  {
    icon: <Headphones className="w-8 h-8 text-accent" />,
    title: "24/7 Support",
    description:
      "Our dedicated support team is always here to help. Questions? We've got answers.",
  },
];

export const FeaturesSection: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 lg:py-40 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Why Choose Us?
          </h2>
          <p className="text-lg text-muted-foreground">
            We've built the most convenient sports booking platform with
            features designed for players like you.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-slide-in-up">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 group"
            >
              <CardHeader>
                <div className="mb-4 p-3 bg-muted rounded-lg w-fit group-hover:bg-primary/10 transition-colors duration-300">
                  {feature.icon}
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
