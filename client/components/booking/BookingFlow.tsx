import React, { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { StepIndicator } from "./StepIndicator";
import { SportSelector } from "./SportSelector";
import { DatePicker } from "./DatePicker";
import { TimeRangeSelector } from "./TimeRangeSelector";
import { ArenaCourts } from "./ArenaCourts";
import {
  SPORTS,
  ARENAS,
  generateAvailability,
  getAvailableArenas,
  getAvailability,
} from "@/lib/mockData";
import { format } from "date-fns";
import { ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";

const STEPS = [
  { id: "sport", label: "Sport" },
  { id: "date", label: "Date" },
  { id: "time", label: "Time" },
  { id: "arenas", label: "Book" },
];

export const BookingFlow: React.FC = () => {
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedSport, setSelectedSport] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [startTime, setStartTime] = useState<string | null>(null);
  const [endTime, setEndTime] = useState<string | null>(null);
  const [selectedSlots, setSelectedSlots] = useState<
    { arenaId: string; slotId: string }[]
  >([]);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [availability] = useState(() => generateAvailability());

  // Get available arenas based on selection
  const availableArenas = useMemo(() => {
    if (!selectedSport || !selectedDate) return [];
    const dateStr = format(selectedDate, "yyyy-MM-dd");
    return getAvailableArenas(availability, dateStr, selectedSport);
  }, [selectedSport, selectedDate, availability]);

  // Get time slots for selected arenas
  const arenaAvailability = useMemo(() => {
    if (!selectedSport || !selectedDate) return {};
    const dateStr = format(selectedDate, "yyyy-MM-dd");
    const slots: { [arenaId: string]: any[] } = {};

    availableArenas.forEach((arena) => {
      const arenaSlots = getAvailability(
        availability,
        dateStr,
        selectedSport,
        arena.id,
      );
      // Filter slots based on time range if selected
      if (startTime && endTime) {
        const startHour = parseInt(startTime.split(":")[0]);
        const endHour = parseInt(endTime.split(":")[0]);
        slots[arena.id] = arenaSlots.filter((slot) => {
          const slotHour = parseInt(slot.startTime.split(":")[0]);
          return slotHour >= startHour && slotHour < endHour;
        });
      } else {
        slots[arena.id] = arenaSlots;
      }
    });

    return slots;
  }, [
    selectedSport,
    selectedDate,
    startTime,
    endTime,
    availableArenas,
    availability,
  ]);

  // Validation checks
  const canProceedToDate = selectedSport !== null;
  const canProceedToTime = selectedDate !== undefined;
  const canProceedToArenas = startTime !== null && endTime !== null;
  const canConfirmBooking = selectedSlots.length > 0;

  // Handlers
  const handleNextStep = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSelectSlot = (arenaId: string, slotId: string) => {
    setSelectedSlots((prev) => [...prev, { arenaId, slotId }]);
  };

  const handleDeselectSlot = (arenaId: string, slotId: string) => {
    setSelectedSlots((prev) =>
      prev.filter(
        (slot) => !(slot.arenaId === arenaId && slot.slotId === slotId),
      ),
    );
  };

  const handleConfirmBooking = () => {
    setShowConfirmation(true);
  };

  const handleCompleteBooking = () => {
    // Simulate booking submission
    const bookingData = {
      sport: SPORTS.find((s) => s.id === selectedSport)?.name,
      date: format(selectedDate!, "PPP"),
      timeRange: `${startTime} - ${endTime}`,
      slots: selectedSlots.length,
      arenas: availableArenas.length,
    };

    console.log("Booking submitted:", bookingData);

    toast({
      title: "Booking Confirmed! 🎉",
      description: `Your ${selectedSlots.length} time slot(s) have been booked successfully.`,
      duration: 5000,
    });

    // Reset flow
    setShowConfirmation(false);
    setCurrentStep(0);
    setSelectedSport(null);
    setSelectedDate(undefined);
    setStartTime(null);
    setEndTime(null);
    setSelectedSlots([]);
  };

  const isLastStep = currentStep === STEPS.length - 1;

  return (
    <>
      <div className="w-full max-w-7xl mx-auto px-4 py-8 sm:py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-3">
            Book Your Favorite Sport
          </h1>
          <p className="text-lg text-muted-foreground">
            Find and reserve sports courts in just a few clicks
          </p>
        </div>

        {/* Step Indicator */}
        <StepIndicator steps={STEPS} currentStep={currentStep} />

        {/* Content */}
        <div className="mb-12 animate-fade-in">
          {currentStep === 0 && (
            <SportSelector
              selectedSport={selectedSport}
              onSelectSport={setSelectedSport}
            />
          )}

          {currentStep === 1 && (
            <DatePicker
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
            />
          )}

          {currentStep === 2 && (
            <TimeRangeSelector
              startTime={startTime}
              endTime={endTime}
              onStartTimeChange={setStartTime}
              onEndTimeChange={setEndTime}
            />
          )}

          {currentStep === 3 && (
            <ArenaCourts
              arenas={availableArenas}
              availability={arenaAvailability}
              selectedSlots={selectedSlots}
              onSelectSlot={handleSelectSlot}
              onDeselectSlot={handleDeselectSlot}
            />
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-3 justify-between">
          <Button
            onClick={handlePrevStep}
            disabled={currentStep === 0}
            variant="outline"
            size="lg"
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Previous</span>
          </Button>

          <Button
            onClick={isLastStep ? handleConfirmBooking : handleNextStep}
            disabled={
              (currentStep === 0 && !canProceedToDate) ||
              (currentStep === 1 && !canProceedToTime) ||
              (currentStep === 2 && !canProceedToArenas) ||
              (currentStep === 3 && !canConfirmBooking)
            }
            size="lg"
            className="gap-2 bg-primary hover:bg-primary/90"
          >
            <span>{isLastStep ? "Confirm Booking" : "Continue"}</span>
            {!isLastStep && <ArrowRight className="w-4 h-4" />}
            {isLastStep && <CheckCircle className="w-4 h-4" />}
          </Button>
        </div>
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl">Confirm Your Booking</DialogTitle>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Summary */}
            <div className="space-y-4 bg-muted/50 rounded-lg p-4">
              <div>
                <p className="text-sm text-muted-foreground">Sport</p>
                <p className="font-semibold text-foreground">
                  {SPORTS.find((s) => s.id === selectedSport)?.name}
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Date</p>
                <p className="font-semibold text-foreground">
                  {selectedDate && format(selectedDate, "PPP")}
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Time</p>
                <p className="font-semibold text-foreground">
                  {startTime} - {endTime}
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Selected Slots</p>
                <p className="font-semibold text-foreground">
                  {selectedSlots.length} slot
                  {selectedSlots.length !== 1 ? "s" : ""}
                </p>
              </div>
            </div>

            {/* Estimated Cost */}
            <div className="border-t border-border pt-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-muted-foreground">Estimated Cost</span>
                <span className="font-bold text-lg text-accent">
                  ${(selectedSlots.length * 25).toLocaleString()}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Price may vary based on arena and time slot selection
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                onClick={() => setShowConfirmation(false)}
                variant="outline"
                className="flex-1"
              >
                Back
              </Button>
              <Button
                onClick={handleCompleteBooking}
                className="flex-1 bg-accent hover:bg-accent/90"
              >
                Complete Booking
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
