import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  initials: string;
  quote: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Alex Chen",
    role: "Basketball Enthusiast",
    avatar: "",
    initials: "AC",
    quote:
      "This app changed how I book courts. No more phone calls, no more waiting. I can book a court in 30 seconds!",
    rating: 5,
  },
  {
    id: "2",
    name: "Sarah Martinez",
    role: "Tennis Player",
    avatar: "",
    initials: "SM",
    quote:
      "Amazing selection of courts and real-time availability is a game changer. The pricing is fair and transparent.",
    rating: 5,
  },
  {
    id: "3",
    name: "James Wilson",
    role: "Soccer Fanatic",
    avatar: "",
    initials: "JW",
    quote:
      "Best sports booking platform I've used. The support team is responsive and helpful. Highly recommended!",
    rating: 4,
  },
  {
    id: "4",
    name: "Emma Thompson",
    role: "Volleyball Coach",
    avatar: "",
    initials: "ET",
    quote:
      "I use this for team bookings regularly. The flexible scheduling and bulk booking options are perfect for us.",
    rating: 5,
  },
  {
    id: "5",
    name: "Michael Park",
    role: "Badminton Player",
    avatar: "",
    initials: "MP",
    quote:
      "Super convenient! The 4-step booking process is intuitive. Even my parents can book without issues.",
    rating: 5,
  },
];

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 lg:py-40 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Loved by Players Worldwide
          </h2>
          <p className="text-lg text-muted-foreground">
            See what our community has to say about their booking experience.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-slide-in-up">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              className="border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
            >
              <CardContent className="p-8 space-y-4 flex flex-col h-full">
                {/* Rating Stars */}
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < testimonial.rating
                          ? "fill-accent text-accent"
                          : "text-muted-foreground/30"
                      }`}
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-foreground leading-relaxed flex-grow">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <Avatar className="h-10 w-10">
                    <AvatarImage
                      src={testimonial.avatar}
                      alt={testimonial.name}
                    />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Testimonials Stats */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div>
            <p className="text-4xl font-bold text-primary mb-2">4.8★</p>
            <p className="text-muted-foreground">Average Rating</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-secondary mb-2">5K+</p>
            <p className="text-muted-foreground">Happy Players</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-accent mb-2">50+</p>
            <p className="text-muted-foreground">Partner Arenas</p>
          </div>
        </div>
      </div>
    </section>
  );
};
