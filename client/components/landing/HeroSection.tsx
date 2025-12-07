import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Zap } from "lucide-react";

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-sports opacity-95" />

      {/* Animated background elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-secondary opacity-20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-accent opacity-10 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
        <div className="text-center space-y-8 animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary-foreground/20 text-primary-foreground px-4 py-2 rounded-full backdrop-blur-sm border border-primary-foreground/30">
            <Zap className="w-4 h-4" />
            <span className="text-sm font-semibold">
              Instant Booking Available
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight">
            Book Your Favorite Sport,{" "}
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              Instantly
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl sm:text-2xl text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
            Find and reserve sports courts in your city with just a few clicks.
            Multiple sports, real-time availability, and competitive prices.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Link to="/booking">
              <Button
                size="lg"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 gap-2 h-14 px-8 text-lg font-semibold"
              >
                Start Booking Now
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10 h-14 px-8 text-lg font-semibold"
            >
              Learn More
            </Button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-16 text-primary-foreground/80 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                <span className="font-bold">5K+</span>
              </div>
              <span>Active Players</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                <span className="font-bold">50+</span>
              </div>
              <span>Arenas Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                <span className="font-bold">⭐ 4.8</span>
              </div>
              <span>Average Rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
