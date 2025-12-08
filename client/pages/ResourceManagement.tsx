import React from "react";
import { NavBar } from "@/components/landing/NavBar";
import { ResourceFlow } from "@/components/resource/ResourceFlow";

export default function ResourceManagement() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <NavBar />
      <main className="flex-1">
        <ResourceFlow />
      </main>
    </div>
  );
}
