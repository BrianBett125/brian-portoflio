"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { motionTokens } from "@/src/content/design-system";
import {
  initialPaymentTraceState,
  paymentTraceCopy,
  paymentTraceExplanations,
  paymentTraceNodes,
  paymentTraceReducer,
  type PaymentTraceNodeId,
  type PaymentTraceScenario,
} from "@/src/content/payment-trace";
import styles from "./RequestTrace.module.css";

const SignalScene = dynamic(() => import("./SignalScene"), { ssr: false });

function TraceConnector({
  index,
  completed,
  active,
  runId,
  reducedMotion,
}: {
  index: number;
  completed: boolean;
  active: boolean;
  runId: number;
  reducedMotion: boolean;
}) {
  const line = (vertical: boolean) => {
    const d = vertical ? "M 8 2 V 98" : "M 2 8 H 98";
    const packet = vertical ? { y: 92 } : { x: 92 };
    return (
      <svg
        className={vertical ? styles.connectorVertical : styles.connectorHorizontal}
        viewBox={vertical ? "0 0 16 100" : "0 0 100 16"}
        preserveAspectRatio="none"
        focusable="false"
      >
        <path className={styles.rail} d={d} />
        {reducedMotion ? (
          <path className={styles.progress} d={d} pathLength={completed ? 1 : 0} />
        ) : (
          <motion.path
            className={styles.progress}
            d={d}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: completed ? 1 : 0 }}
            transition={{ duration: motionTokens.duration.standard / 1000, ease: motionTokens.easeOut }}
          />
        )}
        {active && !reducedMotion && (
          <motion.circle
            key={`${runId}-${index}-${vertical ? "v" : "h"}`}
            className={styles.packet}
            cx={vertical ? 8 : 2}
            cy={vertical ? 2 : 8}
            r="2.8"
            initial={{ x: 0, y: 0, opacity: 0.4 }}
            animate={{ ...packet, opacity: 1 }}
            transition={{ duration: motionTokens.duration.standard / 1000, ease: motionTokens.easeOut }}
          />
        )}
      </svg>
    );
  };

  return <div className={styles.connector} aria-hidden="true">{line(false)}{line(true)}</div>;
}

function stateLabel(
  index: number,
  activeIndex: number,
  status: string,
): string {
  if (index < activeIndex) return "Done";
  if (index > activeIndex || activeIndex < 0) return "Waiting";
  if (status === "success") return "Approved";
  if (status === "duplicate") return "Duplicate no-op";
  if (status === "timeout") return "Timed out";
  return "Current step";
}

function outcomeText(status: string): string {
  if (status === "success") return "Confirmed · access shown online in this simulation.";
  if (status === "duplicate") return "Duplicate callback · no second grant is issued.";
  if (status === "timeout") return "Payment timeout · no access is granted.";
  if (status === "running") return "Simulation in progress.";
  return "Ready · generic simulation, no client system or live data.";
}

export default function RequestTrace() {
  const [state, dispatch] = useReducer(paymentTraceReducer, initialPaymentTraceState);
  const traceRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(false);
  const [wideViewport, setWideViewport] = useState(false);
  const [webglAvailable, setWebglAvailable] = useState(false);
  const [scenePalette, setScenePalette] = useState<{ primary: string; glow: string; border: string } | null>(null);
  const reducedMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const target = traceRef.current;
    if (!target || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateVisibility = () => setPageVisible(!document.hidden);
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  useEffect(() => {
    if (typeof WebGL2RenderingContext === "undefined") return;
    const probe = document.createElement("canvas");
    const context = probe.getContext("webgl2", { powerPreference: "low-power", failIfMajorPerformanceCaveat: true });
    setWebglAvailable(Boolean(context));
    context?.getExtension("WEBGL_lose_context")?.loseContext();
  }, []);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const media = window.matchMedia("(min-width: 761px)");
    const updateViewport = () => setWideViewport(media.matches);
    updateViewport();
    media.addEventListener("change", updateViewport);
    return () => media.removeEventListener("change", updateViewport);
  }, []);

  useEffect(() => {
    const target = traceRef.current;
    if (!target) return;
    const styles = getComputedStyle(target);
    setScenePalette({
      primary: styles.getPropertyValue("--color-primary").trim(),
      glow: styles.getPropertyValue("--color-primary-glow").trim(),
      border: styles.getPropertyValue("--color-border").trim(),
    });
  }, []);

  useEffect(() => {
    if (!inView || state.autoplayStarted) return;
    dispatch({ type: "start", scenario: "payment", autoplay: true, reducedMotion });
  }, [inView, reducedMotion, state.autoplayStarted]);

  useEffect(() => {
    if (state.status !== "running") return;
    if (reducedMotion) {
      dispatch({ type: "finish" });
      return;
    }
    if (!inView) return;
    const timer = window.setTimeout(() => dispatch({ type: "tick" }), motionTokens.duration.slow);
    return () => window.clearTimeout(timer);
  }, [inView, reducedMotion, state.activeIndex, state.status]);

  const selectedNode = paymentTraceExplanations[state.selectedNode];
  const device = typeof navigator === "undefined" ? null : navigator as Navigator & { deviceMemory?: number };
  const canRenderScene = !reducedMotion && inView && pageVisible && wideViewport && webglAvailable && scenePalette !== null &&
    (device?.deviceMemory === undefined || device.deviceMemory >= 4) &&
    (device?.hardwareConcurrency === undefined || device.hardwareConcurrency >= 4);
  const run = (scenario: PaymentTraceScenario) => {
    dispatch({ type: "start", scenario, reducedMotion });
  };

  return (
    <section className={styles.trace} aria-labelledby="request-trace-title">
      <div className={styles.heading}>
        <div>
          <p className={styles.label}>{paymentTraceCopy.label}</p>
          <h2 id="request-trace-title">{paymentTraceCopy.title}</h2>
          <p className={styles.intro}>{paymentTraceCopy.intro}</p>
        </div>
        <p className={styles.disclosure}>{paymentTraceCopy.disclosure}</p>
      </div>

      <div className={styles.controls} role="group" aria-label="Payment simulation scenarios">
        {paymentTraceCopy.controls.map((control, index) => (
          <button
            key={control.scenario}
            type="button"
            className={`${styles.control}${index === 0 ? ` ${styles.controlPrimary}` : ""}`}
            onClick={() => run(control.scenario)}
          >
            {control.label}
          </button>
        ))}
      </div>

      <div ref={traceRef} className={styles.workspace}>
        {canRenderScene && scenePalette && (
          <div className={styles.scene} aria-hidden="true">
            <SignalScene
              activeIndex={state.activeIndex}
              runId={state.runId}
              running={state.status === "running"}
              outcome={state.status}
              palette={scenePalette}
            />
          </div>
        )}
        <ol className={styles.path} aria-label="Subscriber to online access simulation">
          {paymentTraceNodes.map((node, index) => {
            const currentState = stateLabel(index, state.activeIndex, state.status);
            const isCurrent = index === state.activeIndex;
            const isSelected = node.id === state.selectedNode;
            const edgeComplete = index < state.activeIndex;
            const edgeActive = index === state.activeIndex && index < paymentTraceNodes.length - 1 && state.runId > 0 && state.status === "running";
            return (
              <li className={styles.pathItem} key={node.id}>
                <button
                  type="button"
                  className={styles.node}
                  data-state={isCurrent ? state.status : index < state.activeIndex ? "complete" : "waiting"}
                  aria-pressed={isSelected}
                  aria-current={isCurrent ? "step" : undefined}
                  aria-describedby="trace-node-instructions"
                  onClick={() => dispatch({ type: "select-node", node: node.id as PaymentTraceNodeId })}
                >
                  <span className={styles.nodeIndex}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.nodeLabel}>{node.label}</span>
                  <span className={styles.nodeState}>{currentState}</span>
                </button>
                {index < paymentTraceNodes.length - 1 && (
                  <TraceConnector
                    index={index}
                    completed={edgeComplete}
                    active={edgeActive}
                    runId={state.runId}
                    reducedMotion={reducedMotion}
                  />
                )}
              </li>
            );
          })}
        </ol>
        <span id="trace-node-instructions" className="sr-only">Select a step to read its role.</span>

        <div className={styles.footer}>
          <div className={styles.explanation} aria-live="polite" aria-atomic="true">
            <span className={styles.detailLabel}>Selected step · {paymentTraceNodes.find((node) => node.id === state.selectedNode)?.label}</span>
            <p>{selectedNode.job} {selectedNode.protects}</p>
          </div>
          <p className={`${styles.outcome} ${state.status === "success" ? styles.outcomeSuccess : state.status === "duplicate" ? styles.outcomeDuplicate : state.status === "timeout" ? styles.outcomeTimeout : ""}`} role="status">{outcomeText(state.status)}</p>
        </div>

        <ol className={styles.log} aria-label="Simulation event log" aria-live="polite" aria-relevant="additions text">
          {state.log.map((line, index) => <li key={`${state.runId}-${index}`}>{line}</li>)}
        </ol>
      </div>
    </section>
  );
}
