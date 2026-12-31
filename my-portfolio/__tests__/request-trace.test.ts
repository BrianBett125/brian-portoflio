import {
  initialRequestTraceState,
  requestTraceReducer,
  type RequestTraceScenario,
} from "../src/content/request-trace";

function runScenario(scenario: RequestTraceScenario) {
  let state = requestTraceReducer(initialRequestTraceState, { type: "start", scenario });
  for (let step = 0; state.status === "running" && step < 10; step += 1) {
    state = requestTraceReducer(state, { type: "tick" });
  }
  return state;
}

describe("request trace state machine", () => {
  test("runs a request through the response stage", () => {
    const state = runScenario("request");

    expect(state.status).toBe("success");
    expect(state.activeIndex).toBe(5);
    expect(state.log).toContain("Response returns to the client.");
    expect(state.log.at(-1)).toBe("Request completed: response returned in this simulation.");
  });

  test("returns the existing response and skips duplicate background work", () => {
    const state = runScenario("duplicate");

    expect(state.status).toBe("duplicate");
    expect(state.activeIndex).toBe(5);
    expect(state.log).toContain("Background job skipped for the duplicate request.");
    expect(state.log.at(-1)).toBe("Duplicate request: existing response returned; background job skipped.");
  });

  test("stops a timed-out request before the response stage", () => {
    const state = runScenario("timeout");

    expect(state.status).toBe("timeout");
    expect(state.activeIndex).toBe(4);
    expect(state.log.at(-1)).toBe("Request timed out: no response returned.");
    expect(state.log).not.toContain("Response returns to the client.");
  });

  test("autoplays only once and lets a visitor select an explanation", () => {
    const first = requestTraceReducer(initialRequestTraceState, {
      type: "start",
      scenario: "request",
      autoplay: true,
    });

    expect(first.autoplayStarted).toBe(true);
    expect(requestTraceReducer(first, { type: "start", scenario: "request", autoplay: true })).toBe(first);
    expect(requestTraceReducer(first, { type: "select-node", node: "database" }).selectedNode).toBe("database");
  });

  test("completes a static path immediately when reduced motion is requested", () => {
    const state = requestTraceReducer(initialRequestTraceState, {
      type: "start",
      scenario: "timeout",
      reducedMotion: true,
    });

    expect(state.status).toBe("timeout");
    expect(state.activeIndex).toBe(4);
    expect(state.log.at(-1)).toBe("Request timed out: no response returned.");
  });
});
