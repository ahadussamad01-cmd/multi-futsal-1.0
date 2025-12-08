import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { StepIndicator } from "@/components/booking/StepIndicator";
import { ResourceTypeSelector } from "./ResourceTypeSelector";
import { ResourceSportsSelector } from "./ResourceSportsSelector";
import { ResourceAvailability } from "./ResourceAvailability";
import { ResourcePricing } from "./ResourcePricing";
import {
  SPORTS,
  RESOURCE_TYPES,
  generateResourceId,
  validateResource,
  getResourceType,
} from "@/lib/resourceData";
import { SPORTS as SPORTS_LIST } from "@/lib/mockData";
import { ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";

const STEPS = [
  { id: "type", label: "Resource Type" },
  { id: "sports", label: "Sports" },
  { id: "availability", label: "Hours" },
  { id: "pricing", label: "Pricing" },
];

export const ResourceFlow: React.FC = () => {
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(0);
  const [resourceType, setResourceType] = useState<string | null>(null);
  const [selectedSports, setSelectedSports] = useState<string[]>([]);
  const [availabilityStart, setAvailabilityStart] = useState<string | null>(
    null,
  );
  const [availabilityEnd, setAvailabilityEnd] = useState<string | null>(null);
  const [operatingDays, setOperatingDays] = useState<string[]>([]);
  const [pricePerHour, setPricePerHour] = useState<number | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);

  // Validation checks
  const canProceedToSports = resourceType !== null;
  const canProceedToAvailability = selectedSports.length > 0;
  const canProceedToPricing =
    availabilityStart !== null &&
    availabilityEnd !== null &&
    operatingDays.length > 0;
  const canConfirmResource =
    pricePerHour !== null && pricePerHour > 0;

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

  const handleConfirmResource = () => {
    setShowConfirmation(true);
  };

  const handleCompleteResource = () => {
    // Create resource object
    const resourceData = {
      id: generateResourceId(),
      name: `${getResourceType(resourceType!)?.name} - ${new Date().toLocaleDateString()}`,
      type: resourceType!,
      supportedSports: selectedSports,
      availabilityStart: availabilityStart!,
      availabilityEnd: availabilityEnd!,
      operatingDays: operatingDays,
      pricePerHour: pricePerHour!,
      createdAt: new Date().toISOString(),
    };

    console.log("Resource created:", resourceData);

    // Show success toast
    toast({
      title: "Resource Created! 🎉",
      description: `Your ${getResourceType(resourceType!)?.name} has been added successfully.`,
      duration: 5000,
    });

    // Reset flow
    setShowConfirmation(false);
    setCurrentStep(0);
    setResourceType(null);
    setSelectedSports([]);
    setAvailabilityStart(null);
    setAvailabilityEnd(null);
    setOperatingDays([]);
    setPricePerHour(null);
  };

  const isLastStep = currentStep === STEPS.length - 1;
  const resourceTypeObj = getResourceType(resourceType!);

  return (
    <>
      <div className="w-full max-w-7xl mx-auto px-4 py-8 sm:py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-3">
            Add New Resource
          </h1>
          <p className="text-lg text-muted-foreground">
            Create and manage your sports facility resources
          </p>
        </div>

        {/* Step Indicator */}
        <StepIndicator steps={STEPS} currentStep={currentStep} />

        {/* Content */}
        <div className="mb-12 animate-fade-in">
          {currentStep === 0 && (
            <ResourceTypeSelector
              selectedType={resourceType}
              onSelectType={setResourceType}
            />
          )}

          {currentStep === 1 && (
            <ResourceSportsSelector
              selectedType={resourceType!}
              selectedSports={selectedSports}
              onSelectSports={setSelectedSports}
            />
          )}

          {currentStep === 2 && (
            <ResourceAvailability
              startTime={availabilityStart}
              endTime={availabilityEnd}
              operatingDays={operatingDays}
              onStartTimeChange={setAvailabilityStart}
              onEndTimeChange={setAvailabilityEnd}
              onOperatingDaysChange={setOperatingDays}
            />
          )}

          {currentStep === 3 && (
            <ResourcePricing
              price={pricePerHour}
              onPriceChange={setPricePerHour}
              resourceType={resourceTypeObj}
              selectedSports={selectedSports}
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
            onClick={isLastStep ? handleConfirmResource : handleNextStep}
            disabled={
              (currentStep === 0 && !canProceedToSports) ||
              (currentStep === 1 && !canProceedToAvailability) ||
              (currentStep === 2 && !canProceedToPricing) ||
              (currentStep === 3 && !canConfirmResource)
            }
            size="lg"
            className="gap-2 bg-primary hover:bg-primary/90"
          >
            <span>{isLastStep ? "Create Resource" : "Continue"}</span>
            {!isLastStep && <ArrowRight className="w-4 h-4" />}
            {isLastStep && <CheckCircle className="w-4 h-4" />}
          </Button>
        </div>
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl">Confirm Resource</DialogTitle>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Summary */}
            <div className="space-y-4 bg-muted/50 rounded-lg p-4">
              <div>
                <p className="text-sm text-muted-foreground">Resource Type</p>
                <p className="font-semibold text-foreground">
                  {resourceTypeObj?.name}
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Supported Sports</p>
                <p className="font-semibold text-foreground">
                  {selectedSports
                    .map(
                      (sId) =>
                        SPORTS_LIST.find((s) => s.id === sId)?.name ||
                        sId,
                    )
                    .join(", ")}
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Operating Hours</p>
                <p className="font-semibold text-foreground">
                  {availabilityStart} - {availabilityEnd}
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Available Days</p>
                <p className="font-semibold text-foreground capitalize">
                  {operatingDays.join(", ")}
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Price</p>
                <p className="font-semibold text-foreground">
                  ${pricePerHour}/hour
                </p>
              </div>
            </div>

            {/* Daily Revenue Estimate */}
            <div className="border-t border-border pt-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-muted-foreground">Est. Daily Revenue</span>
                <span className="font-bold text-lg text-accent">
                  ${
                    (
                      (parseInt(availabilityEnd!) -
                        parseInt(availabilityStart!)) *
                      pricePerHour!
                    ).toFixed(2)
                  }
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Based on operating hours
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
                onClick={handleCompleteResource}
                className="flex-1 bg-accent hover:bg-accent/90"
              >
                Create Resource
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
