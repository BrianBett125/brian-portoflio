"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { ExclamationTriangleIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";
import { motionTokens } from "@/src/content/design-system";
import {
  initialRequestTraceState,
  requestTraceCopy,
  requestTraceExplanations,
  requestTraceNodes,
  requestTraceReducer,
  type RequestTraceNodeId,
  type RequestTraceScenario,
} from "@/src/content/request-trace";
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
  scenario: RequestTraceScenario | null,
): string {
  if (scenario === "duplicate" && index === 4) return "Skipped";
  if (index < activeIndex) return "Done";
  if (index > activeIndex || activeIndex < 0) return "Waiting";
  if (status === "success") return "Returned";
  if (status === "duplicate") return "Reused";
  if (status === "timeout") return "Timed out";
  return "In progress";
}

function outcomeText(status: string): { icon: string; message: string } {
  if (status === "success") return { icon: "✓", message: "Request completed · response returned in this simulation." };
  if (status === "duplicate") return { icon: "↻", message: "Duplicate request · existing response returned; background job skipped." };
  if (status === "timeout") return { icon: "!", message: "Request timed out · no response returned." };
  if (status === "running") return { icon: "→", message: "Request in progress." };
  return { icon: "·", message: "Ready · generic request simulation, no live system or data." };
}

export default function RequestTrace() {
  const [state, dispatch] = useReducer(requestTraceReducer, initialRequestTraceState);
  const traceRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(false);
  const [wideViewport, setWideViewport] = useState(false);
  const [webglAvailable, setWebglAvailable] = useState(false);
  const [scenePalette, setScenePalette] = useState<{ glow: string; border: string; action: string } | null>(null);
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
      glow: styles.getPropertyValue("--color-primary-glow").trim(),
      border: styles.getPropertyValue("--color-border").trim(),
      action: styles.getPropertyValue("--color-action").trim(),
    });
  }, []);

  useEffect(() => {
    if (!inView || !pageVisible || state.autoplayStarted) return;
    dispatch({ type: "start", scenario: "request", autoplay: true, reducedMotion });
  }, [inView, pageVisible, reducedMotion, state.autoplayStarted]);

  useEffect(() => {
    if (state.status !== "running" || !inView || !pageVisible) return;
    if (reducedMotion) {
      dispatch({ type: "finish" });
      return;
    }
    const timer = window.setTimeout(() => dispatch({ type: "tick" }), 720);
    return () => window.clearTimeout(timer);
  }, [inView, pageVisible, reducedMotion, state.activeIndex, state.status]);

  const selectedNode = requestTraceExplanations[state.selectedNode];
  const device = typeof navigator === "undefined" ? null : navigator as Navigator & { deviceMemory?: number };
  const canRenderScene = !reducedMotion && inView && pageVisible && wideViewport && webglAvailable && scenePalette !== null &&
    (device?.deviceMemory === undefined || device.deviceMemory >= 4) &&
    (device?.hardwareConcurrency === undefined || device.hardwareConcurrency >= 4);
  const run = (scenario: RequestTraceScenario) => {
    dispatch({ type: "start", scenario, reducedMotion });
  };

  return (
    <section className={`ui-card ${styles.trace}`} aria-labelledby="request-trace-title">
      <div className={styles.heading}>
        <div>
          <p className={styles.label}>{requestTraceCopy.label}</p>
          <h2 id="request-trace-title">{requestTraceCopy.title}</h2>
          <p className={styles.intro}>{requestTraceCopy.intro}</p>
        </div>
        <p className={styles.disclosure}>
          <ShieldCheckIcon aria-hidden="true" className={styles.disclosureIcon} />
          <span>{requestTraceCopy.disclosure}</span>
        </p>
      </div>

      <div className={styles.controls} role="group" aria-label="Request simulation scenarios">
        {requestTraceCopy.controls.map((control, index) => (
          <button
            key={control.scenario}
            type="button"
            className={`ui-button${index === 0 ? " ui-button-primary" : ""} ${styles.control}${index === 0 ? ` ${styles.controlPrimary}` : ""}`}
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
              palette={scenePalette}
            />
          </div>
        )}
        <ol className={styles.path} aria-label="Client request path simulation">
          {requestTraceNodes.map((node, index) => {
            const currentState = stateLabel(index, state.activeIndex, state.status, state.scenario);
            const isCurrent = index === state.activeIndex;
            const isSkipped = state.scenario === "duplicate" && index === 4;
            const isSelected = node.id === state.selectedNode;
            const edgeComplete = index < state.activeIndex;
            const edgeActive = index === state.activeIndex && index < requestTraceNodes.length - 1 && state.runId > 0 && state.status === "running";
            return (
              <li className={styles.pathItem} key={node.id}>
                <button
                  type="button"
                  className={`ui-button ${styles.node}`}
                  data-state={isSkipped ? "skipped" : isCurrent ? state.status : index < state.activeIndex ? "complete" : "waiting"}
                  aria-pressed={isSelected}
                  aria-current={isCurrent ? "step" : undefined}
                  aria-describedby="trace-node-instructions"
                  onClick={() => dispatch({ type: "select-node", node: node.id as RequestTraceNodeId })}
                >
                  <span className={styles.nodeIndex}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.nodeLabel}>{node.label}</span>
                  <span className={styles.nodeState}>{currentState}</span>
                </button>
                {index < requestTraceNodes.length - 1 && (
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
            <span className={styles.detailLabel}>Selected step · {requestTraceNodes.find((node) => node.id === state.selectedNode)?.label}</span>
            <p>{selectedNode.job} {selectedNode.protects}</p>
          </div>
          <p className={`${styles.outcome} ${state.status === "success" ? styles.outcomeSuccess : state.status === "duplicate" ? styles.outcomeDuplicate : state.status === "timeout" ? styles.outcomeTimeout : ""}`} role="status">
            {state.status === "timeout" ? <ExclamationTriangleIcon aria-hidden="true" className={styles.warningIcon} /> : <span className={styles.outcomeIcon} aria-hidden="true">{outcomeText(state.status).icon}</span>}
            {outcomeText(state.status).message}
          </p>
        </div>

        <ol className={styles.log} aria-label="Simulation event log" aria-live="polite" aria-relevant="additions text">
          {state.log.map((line, index) => <li key={`${state.runId}-${index}`}>{line}</li>)}
        </ol>
      </div>
    </section>
  );
}
