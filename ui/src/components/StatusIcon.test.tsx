// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";
import { StatusIcon } from "./StatusIcon";

it.each([
  { reason: "active_child", label: "Blocked · waiting on 1 active sub-task", icon: "hourglass", color: "in_queue" },
  { reason: "active_dependency", label: "Blocked · covered by 1 active dependency", icon: "hourglass", color: "in_queue" },
  { reason: null, label: "Blocked", icon: "circle-minus", color: "blocked" },
] as const)("shows a static $icon for $label", async ({ reason, label, icon, color }) => {
  const host = document.body.appendChild(document.createElement("div"));
  const root = createRoot(host);
  const blockerAttention = reason ? {
    state: "covered" as const,
    reason,
    unresolvedBlockerCount: 1,
    coveredBlockerCount: 1,
    stalledBlockerCount: 0,
    attentionBlockerCount: 0,
    sampleBlockerIdentifier: null,
    sampleStalledBlockerIdentifier: null,
  } : null;

  try {
    await act(async () => root.render(<StatusIcon status="blocked" blockerAttention={blockerAttention} />));

    const glyph = host.querySelector('svg[role="img"]')!;
    expect(glyph.getAttribute("aria-label")).toBe(label);
    expect(glyph.classList.contains(`lucide-${icon}`)).toBe(true);
    expect(glyph.getAttribute("style")).toContain(`var(--status-task-icon-${color})`);
    expect(glyph.classList.contains("motion-safe:animate-spin")).toBe(false);
  } finally {
    await act(async () => root.unmount());
    host.remove();
  }
});

it.each(["in_review", "in_progress"])("animates only the current in-progress glyph when picking a status from %s", async (status) => {
  const host = document.body.appendChild(document.createElement("div"));
  const root = createRoot(host);
  try {
    await act(async () => root.render(<StatusIcon status={status} onChange={vi.fn()} />));
    const trigger = host.querySelector("button")!;
    await act(async () => trigger.click());

    const option = document.querySelector('[role="dialog"] svg[aria-label="In Progress"]');
    expect(option).toBeTruthy();
    const isInProgress = status === "in_progress";
    expect(option!.classList.contains("motion-safe:animate-spin")).toBe(isInProgress);
    expect(trigger.querySelector("svg")!.classList.contains("motion-safe:animate-spin")).toBe(isInProgress);
  } finally {
    await act(async () => root.unmount());
    host.remove();
  }
});
