import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Arena, TimeSlot } from "@/lib/mockData";
import { MapPin, Star, Clock, DollarSign, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface ArenaCourtsProps {
  arenas: Arena[];
  availability: { [arenaId: string]: TimeSlot[] };
  selectedSlots: { arenaId: string; slotId: string }[];
  onSelectSlot: (arenaId: string, slotId: string) => void;
  onDeselectSlot: (arenaId: string, slotId: string) => void;
}

export const ArenaCourts: React.FC<ArenaCourtsProps> = ({
  arenas,
  availability,
  selectedSlots,
  onSelectSlot,
  onDeselectSlot,
}) => {
  const isSlotSelected = (arenaId: string, slotId: string) => {
    return selectedSlots.some(
      (slot) => slot.arenaId === arenaId && slot.slotId === slotId,
    );
  };

  const getRatingColor = (rating: number) => {
    if (rating >= 4.7) return "text-green-600";
    if (rating >= 4.5) return "text-blue-600";
    return "text-amber-600";
  };

  return (
    <div className="w-full">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2">
          Available Arenas & Courts
        </h2>
        <p className="text-muted-foreground text-lg">
          Select one or multiple time slots to book
        </p>
      </div>

      <div className="space-y-6">
        {arenas.length === 0 ? (
          <Card className="bg-muted/50">
            <CardContent className="p-12 text-center">
              <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground text-lg">
                No arenas available for your selection
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Try selecting a different date or time range
              </p>
            </CardContent>
          </Card>
        ) : (
          arenas.map((arena) => {
            const slots = availability[arena.id] || [];
            const availableCount = slots.filter((s) => s.available).length;

            return (
              <Card
                key={arena.id}
                className="overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                {/* Arena Header */}
                <CardHeader className="bg-muted/50 pb-4">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex-1">
                      <CardTitle className="text-2xl mb-2">
                        {arena.name}
                      </CardTitle>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          <span className="text-sm">{arena.location}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <Star
                              className={`w-4 h-4 fill-current ${getRatingColor(arena.rating)}`}
                            />
                            <span
                              className={`text-sm font-semibold ${getRatingColor(arena.rating)}`}
                            >
                              {arena.rating}
                            </span>
                          </div>
                          <span className="text-sm text-muted-foreground">
                            {arena.distance} km away
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Courts Badge */}
                    <div className="flex flex-wrap gap-2">
                      {arena.courts.slice(0, 2).map((court) => (
                        <Badge key={court.id} variant="secondary">
                          {court.name}
                        </Badge>
                      ))}
                      {arena.courts.length > 2 && (
                        <Badge variant="outline">
                          +{arena.courts.length - 2} more
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>

                {/* Time Slots Grid */}
                <CardContent className="p-6">
                  {slots.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">
                      No time slots available
                    </p>
                  ) : (
                    <>
                      <p className="text-sm font-semibold text-muted-foreground mb-4">
                        {availableCount} of {slots.length} slots available
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                        {slots.map((slot) => {
                          const isSelected = isSlotSelected(arena.id, slot.id);

                          return (
                            <button
                              key={slot.id}
                              onClick={() => {
                                if (slot.available) {
                                  if (isSelected) {
                                    onDeselectSlot(arena.id, slot.id);
                                  } else {
                                    onSelectSlot(arena.id, slot.id);
                                  }
                                }
                              }}
                              disabled={!slot.available}
                              className={cn(
                                "relative rounded-lg border-2 transition-all duration-300 p-3 text-center disabled:opacity-40 disabled:cursor-not-allowed",
                                slot.available
                                  ? isSelected
                                    ? "border-primary bg-primary text-primary-foreground shadow-lg ring-2 ring-primary ring-offset-2"
                                    : "border-border hover:border-primary hover:bg-accent/30 cursor-pointer"
                                  : "border-border bg-muted/30 cursor-not-allowed",
                              )}
                            >
                              <div className="space-y-2">
                                <p className="font-bold text-sm leading-tight">
                                  {slot.startTime}
                                </p>
                                <p className="text-xs opacity-75">
                                  {slot.endTime}
                                </p>
                                {slot.available && (
                                  <div className="flex items-center justify-center gap-1 text-xs font-semibold text-accent">
                                    <DollarSign className="w-3 h-3" />
                                    {slot.price}
                                  </div>
                                )}
                              </div>

                              {isSelected && (
                                <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent rounded-full flex items-center justify-center shadow-sm">
                                  <Check className="w-4 h-4 text-accent-foreground" />
                                </div>
                              )}

                              {!slot.available && (
                                <div className="absolute inset-0 flex items-center justify-center rounded-[6px]">
                                  <span className="text-xs font-semibold opacity-60">
                                    BOOKED
                                  </span>
                                </div>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            );
          })
        )}
      </div>

      {/* Summary */}
      {selectedSlots.length > 0 && (
        <Card className="mt-8 bg-accent/10 border-accent/30">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Selected slots</p>
                <p className="text-2xl font-bold text-accent">
                  {selectedSlots.length} slot
                  {selectedSlots.length !== 1 ? "s" : ""}
                </p>
              </div>
              <p className="text-sm text-muted-foreground">
                Ready to complete your booking? Click the confirm button below.
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
