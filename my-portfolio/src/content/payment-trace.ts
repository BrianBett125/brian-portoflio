export const paymentTraceNodes = [
  { id: "subscriber", label: "Subscriber" },
  { id: "mpesa", label: "M-Pesa STK push" },
  { id: "callback", label: "Payment callback" },
  { id: "billing", label: "Billing service" },
  { id: "radius", label: "FreeRADIUS" },
  { id: "mikrotik", label: "MikroTik" },
  { id: "online", label: "Online" },
] as const;

export type PaymentTraceNodeId = (typeof paymentTraceNodes)[number]["id"];
export type PaymentTraceScenario = "payment" | "duplicate-callback" | "payment-timeout";
export type PaymentTraceStatus = "idle" | "running" | "success" | "duplicate" | "timeout";

export const paymentTraceCopy = {
  label: "Payment flow · Simulation",
  title: "Follow a purchase to network access.",
  intro: "A generic request trace shows where confirmation, duplicate callbacks, and timeouts change the outcome.",
  disclosure: "No company screenshot, client data, endpoint, or live system is shown.",
  controls: [
    { scenario: "payment", label: "Run payment" },
    { scenario: "duplicate-callback", label: "Duplicate callback" },
    { scenario: "payment-timeout", label: "Payment timeout" },
  ] as const satisfies readonly { scenario: PaymentTraceScenario; label: string }[],
} as const;

export const paymentTraceExplanations: Record<PaymentTraceNodeId, { job: string; protects: string }> = {
  subscriber: {
    job: "Starts the request for a hotspot session.",
    protects: "It anchors the simulation before payment or access can advance.",
  },
  mpesa: {
    job: "Represents the payment request sent for the purchase.",
    protects: "The flow waits for a callback before it approaches network access.",
  },
  callback: {
    job: "Reports a payment result to the generic billing flow.",
    protects: "A timeout stops here and cannot continue to access.",
  },
  billing: {
    job: "Coordinates the payment result with the next access step.",
    protects: "A duplicate callback is treated as a no-op in this simulation.",
  },
  radius: {
    job: "Represents the network-authentication step.",
    protects: "The diagram exposes no account data or authentication configuration.",
  },
  mikrotik: {
    job: "Represents the final device-access step.",
    protects: "The simulated session reaches this step only after payment confirmation.",
  },
  online: {
    job: "Represents an authorized session in the diagram.",
    protects: "It appears only at the end of the confirmed-payment path.",
  },
};

export const paymentTracePath: readonly PaymentTraceNodeId[] = paymentTraceNodes.map((node) => node.id);

const scenarioPaths: Record<PaymentTraceScenario, readonly PaymentTraceNodeId[]> = {
  payment: paymentTracePath,
  "duplicate-callback": ["subscriber", "mpesa", "callback", "billing"],
  "payment-timeout": ["subscriber", "mpesa", "callback"],
};

const stepMessages: Record<PaymentTraceNodeId, string> = {
  subscriber: "Subscriber starts the purchase simulation.",
  mpesa: "Payment request sent in the simulation.",
  callback: "Payment result reaches the callback step.",
  billing: "Billing service evaluates the simulated result.",
  radius: "Network authentication step reached.",
  mikrotik: "Device access step reached.",
  online: "Session shown online in the simulation.",
};

export type PaymentTraceState = {
  scenario: PaymentTraceScenario | null;
  status: PaymentTraceStatus;
  activeIndex: number;
  selectedNode: PaymentTraceNodeId;
  log: readonly string[];
  runId: number;
  autoplayStarted: boolean;
};

export type PaymentTraceAction =
  | { type: "start"; scenario: PaymentTraceScenario; autoplay?: boolean; reducedMotion?: boolean }
  | { type: "tick" }
  | { type: "finish" }
  | { type: "select-node"; node: PaymentTraceNodeId };

export const initialPaymentTraceState: PaymentTraceState = {
  scenario: null,
  status: "idle",
  activeIndex: -1,
  selectedNode: "subscriber",
  log: ["Simulation ready."],
  runId: 0,
  autoplayStarted: false,
};

function terminalStatus(scenario: PaymentTraceScenario): Exclude<PaymentTraceStatus, "idle" | "running"> {
  if (scenario === "duplicate-callback") return "duplicate";
  if (scenario === "payment-timeout") return "timeout";
  return "success";
}

function terminalMessage(scenario: PaymentTraceScenario): string {
  if (scenario === "duplicate-callback") return "Duplicate callback: no second grant is issued.";
  if (scenario === "payment-timeout") return "Payment timed out: no access is granted.";
  return "Payment confirmed: access shown online in this simulation.";
}

function completedState(state: PaymentTraceState, scenario: PaymentTraceScenario): PaymentTraceState {
  const path = scenarioPaths[scenario];
  return {
    ...state,
    scenario,
    status: terminalStatus(scenario),
    activeIndex: path.length - 1,
    selectedNode: path[path.length - 1],
    log: ["Payment simulation started.", ...path.map((node) => stepMessages[node]), terminalMessage(scenario)],
  };
}

export function paymentTraceReducer(state: PaymentTraceState, action: PaymentTraceAction): PaymentTraceState {
  if (action.type === "select-node") return { ...state, selectedNode: action.node };

  if (action.type === "start") {
    if (action.autoplay && state.autoplayStarted) return state;
    const started: PaymentTraceState = {
      ...state,
      scenario: action.scenario,
      status: "running",
      activeIndex: -1,
      selectedNode: "subscriber",
      log: ["Payment simulation started."],
      runId: state.runId + 1,
      autoplayStarted: state.autoplayStarted || Boolean(action.autoplay),
    };
    return action.reducedMotion ? completedState(started, action.scenario) : started;
  }

  if (action.type === "finish") {
    return state.scenario ? completedState(state, state.scenario) : state;
  }

  if (state.status !== "running" || !state.scenario) return state;

  const path = scenarioPaths[state.scenario];
  const nextIndex = state.activeIndex + 1;
  const nextNode = path[nextIndex];
  if (!nextNode) return state;

  const log = [...state.log, stepMessages[nextNode]];
  const isTerminalNode = nextIndex === path.length - 1;
  return {
    ...state,
    activeIndex: nextIndex,
    selectedNode: nextNode,
    status: isTerminalNode ? terminalStatus(state.scenario) : "running",
    log: isTerminalNode ? [...log, terminalMessage(state.scenario)] : log,
  };
}

export function getScenarioPath(scenario: PaymentTraceScenario): readonly PaymentTraceNodeId[] {
  return scenarioPaths[scenario];
}
