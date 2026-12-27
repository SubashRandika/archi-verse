import type { CategoryDefinition } from "../types";

export const resilienceReliability: CategoryDefinition = {
  id: "resilience-reliability",
  title: "Resilience, Reliability & Fault Tolerance",
  shortTitle: "Resilience",
  description:
    "Designing systems that keep working, or fail gracefully, when parts of them break, and observing them so you know when that happens.",
  icon: "resilience",
  order: 10,
  concepts: [
    {
      id: "fault-tolerance",
      title: "Fault Tolerance",
      moduleId: "fault-tolerance",
      keywords: ["bulkhead", "single point of failure", "chaos engineering"],
    },
    {
      id: "graceful-degradation",
      title: "Graceful Degradation",
      moduleId: "graceful-degradation",
      keywords: ["kill switch", "degraded mode", "load shedding"],
    },
    {
      id: "progressive-enhancement",
      title: "Progressive Enhancement",
      moduleId: "progressive-enhancement",
      keywords: ["feature detection", "polyfill", "without JavaScript"],
    },
    {
      id: "error-boundaries",
      title: "Error Boundaries",
      moduleId: "error-boundaries",
      keywords: ["componentDidCatch", "white screen", "crash"],
    },
    {
      id: "retry-and-exponential-backoff",
      title: "Retry and Exponential Backoff",
      moduleId: "retry-and-exponential-backoff",
      keywords: ["retry and backoff", "jitter"],
    },
    {
      id: "circuit-breaker",
      title: "Circuit Breaker",
      moduleId: "circuit-breaker",
    },
    {
      id: "timeout-handling",
      title: "Timeout Handling",
      moduleId: "timeout-handling",
      keywords: ["timeouts", "deadline", "504", "time budget"],
    },
    {
      id: "fallback-ui",
      title: "Fallback UI",
      moduleId: "fallback-ui",
      keywords: [
        "skeleton",
        "empty state",
        "error state",
        "placeholder",
        "spinner",
        "loading state",
      ],
    },
    {
      id: "offline-first-architecture",
      title: "Offline-First Architecture",
      moduleId: "offline-first-architecture",
      keywords: ["local-first"],
    },
    {
      id: "network-resilience",
      title: "Network Resilience",
      moduleId: "network-resilience",
      keywords: ["slow network", "flaky connection", "save data"],
    },
    {
      id: "health-checks",
      title: "Health Checks",
      moduleId: "health-checks",
      keywords: ["liveness", "readiness", "probes", "heartbeat", "health endpoint", "fail open"],
    },
    {
      id: "redundancy",
      title: "Redundancy",
      moduleId: "redundancy",
      keywords: ["replicas", "failover", "standby", "active-active", "N+1"],
    },
    {
      id: "availability-and-reliability",
      title: "Availability and Reliability",
      moduleId: "availability-and-reliability",
      keywords: ["SLA", "SLO", "SLI", "uptime", "nines", "error budget", "MTTR"],
    },
    {
      id: "disaster-recovery",
      title: "Disaster Recovery",
      moduleId: "disaster-recovery",
      keywords: ["RTO", "RPO", "backups", "restore", "failover site", "3-2-1", "ransomware"],
    },
    {
      id: "observability",
      title: "Observability",
      moduleId: "observability",
      keywords: [
        "telemetry",
        "monitoring",
        "logs, metrics and traces",
        "trace ID",
        "sampling",
        "alerts",
      ],
    },
    {
      id: "logging",
      title: "Logging",
      moduleId: "logging",
      keywords: [
        "structured logs",
        "log levels",
        "JSON logs",
        "log rotation",
        "console.log",
        "error tracking",
      ],
    },
    {
      id: "metrics",
      title: "Metrics",
      keywords: ["RED", "Prometheus", "dashboards"],
    },
    {
      id: "distributed-tracing",
      title: "Distributed Tracing",
      keywords: ["OpenTelemetry", "spans", "traces"],
    },
  ],
};
