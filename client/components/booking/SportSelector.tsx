import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SPORTS } from "@/lib/mockData";
import { Activity, Target, Trophy, Zap, Flame, Goal } from "lucide-react";
import { cn } from "@/lib/utils";

interface SportSelectorProps {
  selectedSport: string | null;
  onSelectSport: (sportId: string) => void;
}

const iconMap: { [key: string]: React.ReactNode } = {
  Basketball: <Activity className="w-8 h-8" />,
  Soccer: <Goal className="w-8 h-8" />,
  Tennis: <Trophy className="w-8 h-8" />,
  VolleyballIcon: <Zap className="w-8 h-8" />,
  Badminton: <Zap className="w-8 h-8" />,
  Squash: <Flame className="w-8 h-8" />,
};

export const SportSelector: React.FC<SportSelectorProps> = ({
  selectedSport,
  onSelectSport,
}) => {
  return (
    <div className="w-full">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2">
          Pick Your Sport
        </h2>
        <p className="text-muted-foreground text-lg">
          Choose the sport you want to play
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SPORTS.map((sport) => (
          <div
            key={sport.id}
            onClick={() => onSelectSport(sport.id)}
            className={cn(
              "group relative overflow-hidden rounded-xl transition-all duration-300 cursor-pointer",
              selectedSport === sport.id
                ? "ring-2 ring-primary ring-offset-2"
                : "hover:shadow-md",
            )}
          >
            <Card
              className={cn(
                "h-full transition-all duration-300",
                selectedSport === sport.id
                  ? "bg-primary text-primary-foreground shadow-lg scale-[1.02]"
                  : "bg-card hover:bg-accent/50",
              )}
            >
              <CardContent className="p-6 flex flex-col items-center justify-center min-h-[180px] gap-4">
                <div
                  className={cn(
                    "transition-all duration-300",
                    selectedSport === sport.id
                      ? "text-primary-foreground"
                      : "text-primary",
                  )}
                >
                  {iconMap[sport.icon] || <Activity className="w-8 h-8" />}
                </div>

                <div className="text-center">
                  <h3 className="font-bold text-xl mb-1 leading-tight">
                    {sport.name}
                  </h3>
                  <p
                    className={cn(
                      "text-sm transition-colors duration-300",
                      selectedSport === sport.id
                        ? "text-primary-foreground/90"
                        : "text-muted-foreground",
                    )}
                  >
                    {sport.description}
                  </p>
                </div>

                <div className="w-full mt-2 px-3 py-2 bg-white/10 rounded-md text-sm font-medium text-center">
                  {selectedSport === sport.id ? "Selected" : "Select"}
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};
