"use client";

import { useEffect } from "react";
import { recordVisit } from "@/lib/visitStats";

export const VisitTracker = () => {
  useEffect(() => {
    recordVisit();
  }, []);

  return null;
};

export default VisitTracker;
