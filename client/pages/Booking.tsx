import { NavBar } from "@/components/landing/NavBar";
import { BookingFlow } from "@/components/booking/BookingFlow";

export default function Booking() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30 flex flex-col">
      <NavBar />
      <main className="flex-grow">
        <BookingFlow />
      </main>
    </div>
  );
}
