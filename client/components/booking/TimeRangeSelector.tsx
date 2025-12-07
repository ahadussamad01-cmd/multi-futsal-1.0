import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Clock } from "lucide-react";

interface TimeRangeSelectorProps {
  startTime: string | null;
  endTime: string | null;
  onStartTimeChange: (time: string) => void;
  onEndTimeChange: (time: string) => void;
}

const TIME_OPTIONS = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
];

const formatTimeDisplay = (time: string) => {
  if (!time) return "";
  const [hours, minutes] = time.split(":");
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? "PM" : "AM";
  const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
  return `${displayHour}:${minutes} ${ampm}`;
};

export const TimeRangeSelector: React.FC<TimeRangeSelectorProps> = ({
  startTime,
  endTime,
  onStartTimeChange,
  onEndTimeChange,
}) => {
  const getAvailableEndTimes = () => {
    if (!startTime) return TIME_OPTIONS;
    const startIndex = TIME_OPTIONS.indexOf(startTime);
    return TIME_OPTIONS.slice(startIndex + 1);
  };

  const durationHours =
    startTime && endTime
      ? parseInt(endTime.split(":")[0]) - parseInt(startTime.split(":")[0])
      : 0;

  return (
    <div className="w-full">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2">
          Pick a Time Range
        </h2>
        <p className="text-muted-foreground text-lg">
          How long do you want to play?
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Time Inputs */}
        <div className="space-y-6">
          <Card className="shadow-sm">
            <CardContent className="p-6 space-y-6">
              {/* Start Time */}
              <div className="space-y-3">
                <label className="text-sm font-semibold text-foreground">
                  Start Time
                </label>
                <Select
                  value={startTime || ""}
                  onValueChange={onStartTimeChange}
                >
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select start time" />
                  </SelectTrigger>
                  <SelectContent>
                    {TIME_OPTIONS.map((time) => (
                      <SelectItem key={time} value={time}>
                        {formatTimeDisplay(time)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* End Time */}
              <div className="space-y-3">
                <label className="text-sm font-semibold text-foreground">
                  End Time
                </label>
                <Select value={endTime || ""} onValueChange={onEndTimeChange}>
                  <SelectTrigger
                    disabled={!startTime}
                    className="h-12 disabled:opacity-50"
                  >
                    <SelectValue placeholder="Select end time" />
                  </SelectTrigger>
                  <SelectContent>
                    {getAvailableEndTimes().map((time) => (
                      <SelectItem key={time} value={time}>
                        {formatTimeDisplay(time)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Info */}
              <div className="bg-muted/50 rounded-lg p-4">
                <p className="text-sm text-muted-foreground text-center">
                  {startTime && endTime ? (
                    <>
                      <span className="font-semibold text-foreground">
                        {durationHours} hour{durationHours !== 1 ? "s" : ""}
                      </span>
                      {" duration selected"}
                    </>
                  ) : (
                    "Select both start and end times"
                  )}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Display Card */}
        <div className="flex flex-col justify-center">
          {startTime && endTime ? (
            <Card className="bg-gradient-sports text-primary-foreground shadow-md">
              <CardContent className="p-8 space-y-6">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <Clock className="w-6 h-6" />
                  <h3 className="text-xl font-bold">Your Time Selection</h3>
                </div>

                <div className="space-y-4">
                  <div className="bg-primary-foreground/20 rounded-lg p-4 space-y-2">
                    <p className="text-sm opacity-90 font-medium">From</p>
                    <p className="text-3xl font-bold">
                      {formatTimeDisplay(startTime)}
                    </p>
                  </div>

                  <div className="bg-primary-foreground/20 rounded-lg p-4 space-y-2">
                    <p className="text-sm opacity-90 font-medium">To</p>
                    <p className="text-3xl font-bold">
                      {formatTimeDisplay(endTime)}
                    </p>
                  </div>

                  <div className="border-t border-primary-foreground/30 pt-4">
                    <p className="text-sm opacity-90">Duration</p>
                    <p className="text-2xl font-bold">
                      {durationHours} hour{durationHours !== 1 ? "s" : ""}
                    </p>
                  </div>
                </div>

                <p className="text-xs opacity-80 text-center pt-4">
                  Ready to find available arenas?
                </p>
              </CardContent>
            </Card>
          ) : (
            <Card className="bg-muted/50">
              <CardContent className="p-8 text-center">
                <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">
                  Select your preferred time range to continue
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};
