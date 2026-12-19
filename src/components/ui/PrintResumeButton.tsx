"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function PrintResumeButton() {
  return (
    <Button onClick={() => window.print()} size="md">
      <Printer className="h-4 w-4" aria-hidden="true" />
      <span>Download / Save PDF</span>
    </Button>
  );
}
