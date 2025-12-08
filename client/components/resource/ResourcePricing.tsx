import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ResourceType } from "@/lib/resourceData";
import { SPORTS as SPORTS_LIST } from "@/lib/mockData";
import { DollarSign, TrendingUp } from "lucide-react";

interface ResourcePricingProps {
  price: number | null;
  onPriceChange: (price: number) => void;
  resourceType: ResourceType | undefined;
  selectedSports: string[];
}

export const ResourcePricing: React.FC<ResourcePricingProps> = ({
  price,
  onPriceChange,
  resourceType,
  selectedSports,
}) => {
  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    if (!isNaN(value) && value >= 0) {
      onPriceChange(value);
    }
  };

  // Calculate estimated metrics (assuming 8 hours of operation and 5 days per week)
  const estimatedHoursPerDay = 8;
  const estimatedDaysPerWeek = 5;
  const dailyRevenue = price ? price * estimatedHoursPerDay : 0;
  const weeklyRevenue = dailyRevenue * estimatedDaysPerWeek;
  const monthlyRevenue = weeklyRevenue * 4;

  return (
    <div className="w-full space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">
          Set Pricing
        </h2>
        <p className="text-muted-foreground text-lg">
          Define your hourly rate
        </p>
      </div>

      {/* Price Input */}
      <Card className="bg-card">
        <CardContent className="p-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="price" className="text-base font-semibold">
              Price Per Hour
            </Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="price"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={price || ""}
                onChange={handlePriceChange}
                className="pl-10 text-xl font-bold h-12"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Enter the cost per hour for booking this resource
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Revenue Estimates */}
      {price && price > 0 && (
        <div>
          <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-accent" />
            Revenue Estimates
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Daily Revenue */}
            <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <CardContent className="p-6 text-center">
                <p className="text-sm font-medium text-muted-foreground mb-2">
                  Daily
                </p>
                <p className="text-3xl font-bold text-primary">
                  ${dailyRevenue.toFixed(2)}
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  (~{estimatedHoursPerDay}h operation)
                </p>
              </CardContent>
            </Card>

            {/* Weekly Revenue */}
            <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
              <CardContent className="p-6 text-center">
                <p className="text-sm font-medium text-muted-foreground mb-2">
                  Weekly
                </p>
                <p className="text-3xl font-bold text-accent">
                  ${weeklyRevenue.toFixed(2)}
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  (~{estimatedDaysPerWeek} days)
                </p>
              </CardContent>
            </Card>

            {/* Monthly Revenue */}
            <Card className="bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/20">
              <CardContent className="p-6 text-center">
                <p className="text-sm font-medium text-muted-foreground mb-2">
                  Monthly
                </p>
                <p className="text-3xl font-bold text-secondary">
                  ${monthlyRevenue.toFixed(2)}
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  (Estimated)
                </p>
              </CardContent>
            </Card>
          </div>

          <p className="text-xs text-muted-foreground mt-4 text-center">
            *Estimates based on {estimatedHoursPerDay} hours/day operation and
            {estimatedDaysPerWeek} days/week availability
          </p>
        </div>
      )}

      {/* Configuration Summary */}
      <Card className="bg-muted/50 border-muted">
        <CardContent className="p-6">
          <h3 className="font-bold text-lg text-foreground mb-4">
            Configuration Summary
          </h3>

          <div className="space-y-3">
            {/* Resource Type */}
            <div className="flex justify-between items-start pb-3 border-b border-border">
              <span className="text-sm font-medium text-muted-foreground">
                Resource Type
              </span>
              <span className="text-sm font-semibold text-foreground">
                {resourceType?.name || "Not selected"}
              </span>
            </div>

            {/* Sports Count */}
            <div className="flex justify-between items-start pb-3 border-b border-border">
              <span className="text-sm font-medium text-muted-foreground">
                Supported Sports
              </span>
              <span className="text-sm font-semibold text-foreground">
                {selectedSports.length > 0
                  ? `${selectedSports.length} sport${selectedSports.length !== 1 ? "s" : ""}`
                  : "None selected"}
              </span>
            </div>

            {/* Sports List */}
            {selectedSports.length > 0 && (
              <div className="flex justify-between items-start pb-3 border-b border-border">
                <span className="text-sm font-medium text-muted-foreground">
                  List
                </span>
                <div className="text-right">
                  {selectedSports.map((sportId) => {
                    const sport = SPORTS_LIST.find((s) => s.id === sportId);
                    return (
                      <div
                        key={sportId}
                        className="text-sm text-foreground font-medium"
                      >
                        {sport?.name}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Price */}
            <div className="flex justify-between items-start">
              <span className="text-sm font-medium text-muted-foreground">
                Price Per Hour
              </span>
              <span className="text-lg font-bold text-accent">
                {price ? `$${price.toFixed(2)}` : "Not set"}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {price && price > 0 && (
        <div className="bg-accent/10 border border-accent/30 rounded-lg p-4">
          <p className="text-sm text-accent font-semibold">✓ Ready to create</p>
          <p className="text-xs text-accent/80 mt-1">
            All required fields are completed. Click "Create Resource" to finalize.
          </p>
        </div>
      )}
    </div>
  );
};
