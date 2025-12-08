import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  RESOURCE_TYPES,
  getSportsForResourceType,
} from "@/lib/resourceData";
import { SPORTS as SPORTS_LIST } from "@/lib/mockData";
import {
  Activity,
  Trophy,
  Goal,
  Zap,
  Flame,
  Target,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ResourceSportsSelectorProps {
  selectedType: string;
  selectedSports: string[];
  onSelectSports: (sportIds: string[]) => void;
}

const iconMap: { [key: string]: React.ReactNode } = {
  Basketball: <Activity className="w-6 h-6" />,
  Soccer: <Goal className="w-6 h-6" />,
  Tennis: <Trophy className="w-6 h-6" />,
  VolleyballIcon: <Zap className="w-6 h-6" />,
  Badminton: <Zap className="w-6 h-6" />,
  Squash: <Flame className="w-6 h-6" />,
};

export const ResourceSportsSelector: React.FC<ResourceSportsSelectorProps> = ({
  selectedType,
  selectedSports,
  onSelectSports,
}) => {
  const resourceType = RESOURCE_TYPES.find((rt) => rt.id === selectedType);
  const availableSports = getSportsForResourceType(selectedType, SPORTS_LIST);

  const handleToggleSport = (sportId: string) => {
    if (selectedSports.includes(sportId)) {
      onSelectSports(selectedSports.filter((s) => s !== sportId));
    } else {
      onSelectSports([...selectedSports, sportId]);
    }
  };

  return (
    <div className="w-full">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2">
          Select Sports
        </h2>
        <p className="text-muted-foreground text-lg">
          Which sports can be played on your {resourceType?.name}?
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {availableSports.map((sport) => (
          <div
            key={sport.id}
            className="cursor-pointer"
            onClick={() => handleToggleSport(sport.id)}
          >
            <Card
              className={cn(
                "h-full transition-all duration-300",
                selectedSports.includes(sport.id)
                  ? "bg-accent text-accent-foreground shadow-lg ring-2 ring-accent ring-offset-2"
                  : "bg-card hover:bg-muted",
              )}
            >
              <CardContent className="p-6 flex items-start gap-4">
                <div className="flex-shrink-0 pt-1">
                  <Checkbox
                    checked={selectedSports.includes(sport.id)}
                    onCheckedChange={() => handleToggleSport(sport.id)}
                    className="w-6 h-6"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className={cn(
                        "transition-all duration-300",
                        selectedSports.includes(sport.id)
                          ? "text-accent-foreground"
                          : "text-primary",
                      )}
                    >
                      {iconMap[sport.icon] || <Target className="w-6 h-6" />}
                    </div>
                    <h3 className="font-bold text-lg leading-tight">
                      {sport.name}
                    </h3>
                  </div>
                  <p
                    className={cn(
                      "text-sm",
                      selectedSports.includes(sport.id)
                        ? "text-accent-foreground/90"
                        : "text-muted-foreground",
                    )}
                  >
                    {sport.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>

      {availableSports.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <p>No sports available for this resource type.</p>
        </div>
      )}

      {selectedSports.length > 0 && (
        <div className="bg-muted rounded-lg p-4">
          <p className="text-sm font-semibold text-foreground mb-2">
            Selected Sports ({selectedSports.length}):
          </p>
          <div className="flex flex-wrap gap-2">
            {selectedSports.map((sportId) => {
              const sport = SPORTS_LIST.find((s) => s.id === sportId);
              return (
                <div
                  key={sportId}
                  className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium"
                >
                  {sport?.name}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
