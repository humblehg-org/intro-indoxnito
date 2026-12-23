"use client";

import type { ComponentProps } from "react";
import { track, type AnalyticsEvents } from "@/lib/analytics";

type Props = ComponentProps<"a"> & { cta: AnalyticsEvents["cta_clicked"]["cta"] };

export function TrackedLink({ cta, ...props }: Props) {
  return <a {...props} onClick={() => track("cta_clicked", { cta })} />;
}
