import React from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import { format } from "date-fns";

interface DatePickerProps {
  selectedDate: Date | undefined;
  onSelectDate: (date: Date) => void;
}

export const DatePicker: React.FC<DatePickerProps> = ({
  selectedDate,
  onSelectDate,
}) => {
  return (
    <div className="w-full">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2">Pick a Date</h2>
        <p className="text-muted-foreground text-lg">
          When do you want to play?
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Calendar */}
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(date) => {
                if (date) onSelectDate(date);
              }}
              disabled={(date) => {
                // Disable past dates
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                return date < today;
              }}
              className="w-full"
            />
          </CardContent>
        </Card>

        {/* Selected Date Display */}
        <div className="flex flex-col justify-center">
          {selectedDate ? (
            <div className="space-y-6">
              <Card className="bg-gradient-sports text-primary-foreground shadow-md">
                <CardContent className="p-8">
                  <div className="text-center space-y-3">
                    <p className="text-sm font-medium opacity-90">
                      Selected Date
                    </p>
                    <div className="text-4xl font-bold">
                      {format(selectedDate, "d")}
                    </div>
                    <div className="text-xl font-semibold opacity-90">
                      {format(selectedDate, "EEEE")}
                    </div>
                    <div className="text-sm opacity-90">
                      {format(selectedDate, "MMMM yyyy")}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-2 text-center">
                <p className="text-sm text-muted-foreground">
                  Ready to proceed?
                </p>
                <p className="text-xs text-muted-foreground">
                  Click continue to select a time range
                </p>
              </div>
            </div>
          ) : (
            <Card className="bg-muted/50">
              <CardContent className="p-8 text-center">
                <p className="text-muted-foreground">
                  Select a date from the calendar to see details
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};
