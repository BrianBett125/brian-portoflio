import {
  initialPaymentTraceState,
  paymentTraceReducer,
  type PaymentTraceScenario,
} from "../src/content/payment-trace";

function runScenario(scenario: PaymentTraceScenario) {
  let state = paymentTraceReducer(initialPaymentTraceState, { type: "start", scenario });
  for (let step = 0; state.status === "running" && step < 10; step += 1) {
    state = paymentTraceReducer(state, { type: "tick" });
  }
  return state;
}

describe("payment trace state machine", () => {
  test("runs the confirmed payment path through online access", () => {
    const state = runScenario("payment");

    expect(state.status).toBe("success");
    expect(state.activeIndex).toBe(6);
    expect(state.log).toContain("Session shown online in the simulation.");
    expect(state.log.at(-1)).toBe("Payment confirmed: access shown online in this simulation.");
  });

  test("treats a duplicate callback as a no-op and never reaches online", () => {
    const state = runScenario("duplicate-callback");

    expect(state.status).toBe("duplicate");
    expect(state.activeIndex).toBe(3);
    expect(state.log.at(-1)).toBe("Duplicate callback: no second grant is issued.");
    expect(state.log).not.toContain("Session shown online in the simulation.");
    expect(state.log).toContain("Billing service evaluates the simulated result.");
  });

  test("stops a timed-out payment at the callback without granting access", () => {
    const state = runScenario("payment-timeout");

    expect(state.status).toBe("timeout");
    expect(state.activeIndex).toBe(2);
    expect(state.log.at(-1)).toBe("Payment timed out: no access is granted.");
    expect(state.log).not.toContain("Session shown online in the simulation.");
  });

  test("autoplays only once and lets a visitor select an explanation", () => {
    const first = paymentTraceReducer(initialPaymentTraceState, {
      type: "start",
      scenario: "payment",
      autoplay: true,
    });

    expect(first.autoplayStarted).toBe(true);
    expect(paymentTraceReducer(first, { type: "start", scenario: "payment", autoplay: true })).toBe(first);
    expect(paymentTraceReducer(first, { type: "select-node", node: "mikrotik" }).selectedNode).toBe("mikrotik");
  });

  test("completes a static path immediately when reduced motion is requested", () => {
    const state = paymentTraceReducer(initialPaymentTraceState, {
      type: "start",
      scenario: "payment-timeout",
      reducedMotion: true,
    });

    expect(state.status).toBe("timeout");
    expect(state.activeIndex).toBe(2);
    expect(state.log.at(-1)).toBe("Payment timed out: no access is granted.");
  });
});
