import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface ResourceAvailabilityProps {
  startTime: string | null;
  endTime: string | null;
  operatingDays: string[];
  onStartTimeChange: (time: string) => void;
  onEndTimeChange: (time: string) => void;
  onOperatingDaysChange: (days: string[]) => void;
}

const DAYS = [
  { id: "monday", label: "Monday" },
  { id: "tuesday", label: "Tuesday" },
  { id: "wednesday", label: "Wednesday" },
  { id: "thursday", label: "Thursday" },
  { id: "friday", label: "Friday" },
  { id: "saturday", label: "Saturday" },
  { id: "sunday", label: "Sunday" },
];

const HOURS = Array.from({ length: 24 }, (_, i) => {
  const hour = i.toString().padStart(2, "0");
  return { value: hour, label: `${hour}:00` };
});

export const ResourceAvailability: React.FC<ResourceAvailabilityProps> = ({
  startTime,
  endTime,
  operatingDays,
  onStartTimeChange,
  onEndTimeChange,
  onOperatingDaysChange,
}) => {
  const handleToggleDay = (dayId: string) => {
    if (operatingDays.includes(dayId)) {
      onOperatingDaysChange(operatingDays.filter((d) => d !== dayId));
    } else {
      onOperatingDaysChange([...operatingDays, dayId]);
    }
  };

  const handleSelectAllDays = () => {
    if (operatingDays.length === DAYS.length) {
      onOperatingDaysChange([]);
    } else {
      onOperatingDaysChange(DAYS.map((d) => d.id));
    }
  };

  const startHour = startTime ? parseInt(startTime) : null;
  const endHour = endTime ? parseInt(endTime) : null;
  const duration = startHour !== null && endHour !== null ? endHour - startHour : 0;

  return (
    <div className="w-full space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">
          Set Operating Hours
        </h2>
        <p className="text-muted-foreground text-lg">
          Define when your resource is available
        </p>
      </div>

      {/* Operating Hours */}
      <Card className="bg-card">
        <CardContent className="p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Start Time */}
            <div className="space-y-2">
              <Label htmlFor="start-time" className="text-base font-semibold">
                Opening Time
              </Label>
              <Select value={startTime || ""} onValueChange={onStartTimeChange}>
                <SelectTrigger id="start-time" className="w-full">
                  <SelectValue placeholder="Select opening time" />
                </SelectTrigger>
                <SelectContent>
                  {HOURS.map((hour) => (
                    <SelectItem key={hour.value} value={hour.value}>
                      {hour.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* End Time */}
            <div className="space-y-2">
              <Label htmlFor="end-time" className="text-base font-semibold">
                Closing Time
              </Label>
              <Select
                value={endTime || ""}
                onValueChange={onEndTimeChange}
                disabled={!startTime}
              >
                <SelectTrigger
                  id="end-time"
                  className="w-full"
                  disabled={!startTime}
                >
                  <SelectValue placeholder="Select closing time" />
                </SelectTrigger>
                <SelectContent>
                  {HOURS.map((hour) => {
                    const hourNum = parseInt(hour.value);
                    const isValidOption =
                      !startTime || hourNum > parseInt(startTime);
                    return (
                      <SelectItem
                        key={hour.value}
                        value={hour.value}
                        disabled={!isValidOption}
                      >
                        {hour.label}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Duration Display */}
          {startTime && endTime && (
            <div className="bg-accent/10 border border-accent rounded-lg p-4">
              <p className="text-sm text-muted-foreground mb-1">
                Daily Operating Hours
              </p>
              <p className="text-2xl font-bold text-accent">
                {duration} hour{duration !== 1 ? "s" : ""}
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                {startTime}:00 - {endTime}:00
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Operating Days */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-foreground">Operating Days</h3>
          <button
            onClick={handleSelectAllDays}
            className="text-sm text-primary hover:text-primary/90 font-medium"
          >
            {operatingDays.length === DAYS.length ? "Clear All" : "Select All"}
          </button>
        </div>

        <Card className="bg-card">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {DAYS.map((day) => (
                <div key={day.id} className="flex items-center gap-3">
                  <Checkbox
                    id={day.id}
                    checked={operatingDays.includes(day.id)}
                    onCheckedChange={() => handleToggleDay(day.id)}
                    className="w-5 h-5"
                  />
                  <Label
                    htmlFor={day.id}
                    className="font-medium cursor-pointer text-foreground"
                  >
                    {day.label}
                  </Label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {operatingDays.length > 0 && (
          <div className="bg-muted rounded-lg p-4 mt-4">
            <p className="text-sm font-semibold text-foreground mb-2">
              Available: {operatingDays.length} day{operatingDays.length !== 1 ? "s" : ""} per week
            </p>
            <p className="text-sm text-muted-foreground">
              {DAYS.filter((d) => operatingDays.includes(d.id))
                .map((d) => d.label)
                .join(", ")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
