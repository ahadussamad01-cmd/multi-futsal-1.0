import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { RESOURCE_TYPES } from "@/lib/resourceData";
import {
  Activity,
  Target,
  Trophy,
  Zap,
  Flame,
  Goal,
  Grid3x3,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ResourceTypeSelectorProps {
  selectedType: string | null;
  onSelectType: (typeId: string) => void;
}

const iconMap: { [key: string]: React.ReactNode } = {
  Basketball: <Activity className="w-8 h-8" />,
  Target: <Target className="w-8 h-8" />,
  Trophy: <Trophy className="w-8 h-8" />,
  Zap: <Zap className="w-8 h-8" />,
  Flame: <Flame className="w-8 h-8" />,
  Goal: <Goal className="w-8 h-8" />,
  Grid: <Grid3x3 className="w-8 h-8" />,
};

export const ResourceTypeSelector: React.FC<ResourceTypeSelectorProps> = ({
  selectedType,
  onSelectType,
}) => {
  return (
    <div className="w-full">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2">
          Select Resource Type
        </h2>
        <p className="text-muted-foreground text-lg">
          Choose the type of resource you want to add
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {RESOURCE_TYPES.map((type) => (
          <div
            key={type.id}
            onClick={() => onSelectType(type.id)}
            className={cn(
              "group relative overflow-hidden rounded-xl transition-all duration-300 cursor-pointer",
              selectedType === type.id
                ? "ring-2 ring-primary ring-offset-2"
                : "hover:shadow-md",
            )}
          >
            <Card
              className={cn(
                "h-full transition-all duration-300",
                selectedType === type.id
                  ? "bg-primary text-primary-foreground shadow-lg scale-[1.02]"
                  : "bg-card hover:bg-accent/50",
              )}
            >
              <CardContent className="p-6 flex flex-col items-center justify-center min-h-[200px] gap-4">
                <div
                  className={cn(
                    "transition-all duration-300",
                    selectedType === type.id
                      ? "text-primary-foreground"
                      : "text-primary",
                  )}
                >
                  {iconMap[type.icon] || <Grid3x3 className="w-8 h-8" />}
                </div>

                <div className="text-center">
                  <h3 className="font-bold text-xl mb-1 leading-tight">
                    {type.name}
                  </h3>
                  <p
                    className={cn(
                      "text-sm transition-colors duration-300",
                      selectedType === type.id
                        ? "text-primary-foreground/90"
                        : "text-muted-foreground",
                    )}
                  >
                    {type.description}
                  </p>
                </div>

                <div className="w-full mt-2 px-3 py-2 bg-white/10 rounded-md text-sm font-medium text-center">
                  {selectedType === type.id ? "Selected" : "Select"}
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};
