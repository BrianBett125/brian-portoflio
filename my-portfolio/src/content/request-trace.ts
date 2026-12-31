export const requestTraceNodes = [
  { id: "client", label: "Client" },
  { id: "api", label: "API" },
  { id: "authentication", label: "Authentication" },
  { id: "database", label: "Database" },
  { id: "background-job", label: "Background job" },
  { id: "response", label: "Response" },
] as const;

export type RequestTraceNodeId = (typeof requestTraceNodes)[number]["id"];
export type RequestTraceScenario = "request" | "duplicate" | "timeout";
export type RequestTraceStatus = "idle" | "running" | "success" | "duplicate" | "timeout";

export const requestTraceCopy = {
  label: "Simulation",
  title: "A request, from client to response.",
  intro: "Follow a generic request through an application stack and see where duplicate work or a timeout changes the outcome.",
  disclosure: "No company system, client data, or live endpoint is used.",
  controls: [
    { scenario: "request", label: "Send request" },
    { scenario: "duplicate", label: "Send duplicate" },
    { scenario: "timeout", label: "Cause timeout" },
  ] as const satisfies readonly { scenario: RequestTraceScenario; label: string }[],
} as const;

export const requestTraceExplanations: Record<RequestTraceNodeId, { job: string; protects: string }> = {
  client: { job: "A client starts an application request.", protects: "The example contains no account or request data." },
  api: { job: "An API receives and routes the request.", protects: "The API is shown as a boundary, not a live endpoint." },
  authentication: { job: "Authentication checks identity and permissions.", protects: "No credentials or identity details are simulated." },
  database: { job: "The database reads or updates application state.", protects: "No records or schema from a real system are shown." },
  "background-job": { job: "Deferred work runs outside the request path.", protects: "A duplicate skips the job; a timeout can stop the response." },
  response: { job: "The result returns to the client.", protects: "Every outcome in this diagram is simulated." },
};

export const requestTracePath: readonly RequestTraceNodeId[] = requestTraceNodes.map((node) => node.id);

const scenarioPaths: Record<RequestTraceScenario, readonly RequestTraceNodeId[]> = {
  request: requestTracePath,
  duplicate: requestTracePath,
  timeout: requestTracePath.slice(0, 5),
};

const stepMessages: Record<RequestTraceNodeId, string> = {
  client: "Client sends the request.",
  api: "API routes the request.",
  authentication: "Authentication checks the request.",
  database: "Database work completes.",
  "background-job": "Background job starts.",
  response: "Response returns to the client.",
};

export type RequestTraceState = {
  scenario: RequestTraceScenario | null;
  status: RequestTraceStatus;
  activeIndex: number;
  selectedNode: RequestTraceNodeId;
  log: readonly string[];
  runId: number;
  autoplayStarted: boolean;
};

export type RequestTraceAction =
  | { type: "start"; scenario: RequestTraceScenario; autoplay?: boolean; reducedMotion?: boolean }
  | { type: "tick" }
  | { type: "finish" }
  | { type: "select-node"; node: RequestTraceNodeId };

export const initialRequestTraceState: RequestTraceState = {
  scenario: null,
  status: "idle",
  activeIndex: -1,
  selectedNode: "client",
  log: ["Simulation ready."],
  runId: 0,
  autoplayStarted: false,
};

function terminalStatus(scenario: RequestTraceScenario): Exclude<RequestTraceStatus, "idle" | "running"> {
  if (scenario === "duplicate") return "duplicate";
  if (scenario === "timeout") return "timeout";
  return "success";
}

function terminalMessage(scenario: RequestTraceScenario): string {
  if (scenario === "duplicate") return "Duplicate request: existing response returned; background job skipped.";
  if (scenario === "timeout") return "Request timed out: no response returned.";
  return "Request completed: response returned in this simulation.";
}

function completedState(state: RequestTraceState, scenario: RequestTraceScenario): RequestTraceState {
  const path = scenarioPaths[scenario];
  return {
    ...state,
    scenario,
    status: terminalStatus(scenario),
    activeIndex: requestTraceNodes.findIndex((node) => node.id === path[path.length - 1]),
    selectedNode: path[path.length - 1],
    log: [
      "Simulation started.",
      ...path.map((node) => scenario === "duplicate" && node === "background-job" ? "Background job skipped for the duplicate request." : stepMessages[node]),
      terminalMessage(scenario),
    ],
  };
}

export function requestTraceReducer(state: RequestTraceState, action: RequestTraceAction): RequestTraceState {
  if (action.type === "select-node") return { ...state, selectedNode: action.node };

  if (action.type === "start") {
    if (action.autoplay && state.autoplayStarted) return state;
    const started: RequestTraceState = {
      ...state,
      scenario: action.scenario,
      status: "running",
      activeIndex: -1,
      selectedNode: "client",
      log: ["Simulation started."],
      runId: state.runId + 1,
      autoplayStarted: state.autoplayStarted || Boolean(action.autoplay),
    };
    return action.reducedMotion ? completedState(started, action.scenario) : started;
  }

  if (action.type === "finish") return state.scenario ? completedState(state, state.scenario) : state;
  if (state.status !== "running" || !state.scenario) return state;

  const path = scenarioPaths[state.scenario];
  const nextIndex = state.activeIndex + 1;
  const nextNode = path[nextIndex];
  if (!nextNode) return state;
  const isTerminalNode = nextIndex === path.length - 1;
  const logEntry = state.scenario === "duplicate" && nextNode === "background-job"
    ? "Background job skipped for the duplicate request."
    : stepMessages[nextNode];

  return {
    ...state,
    activeIndex: nextIndex,
    selectedNode: nextNode,
    status: isTerminalNode ? terminalStatus(state.scenario) : "running",
    log: isTerminalNode ? [...state.log, logEntry, terminalMessage(state.scenario)] : [...state.log, logEntry],
  };
}

export function getRequestScenarioPath(scenario: RequestTraceScenario): readonly RequestTraceNodeId[] {
  return scenarioPaths[scenario];
}
