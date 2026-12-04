import type { CategoryDefinition } from "../types";

export const apiCommunication: CategoryDefinition = {
  id: "api-communication",
  title: "API Integration & Communication Architecture",
  description:
    "How clients and servers talk: the protocols, API styles and gateways involved, and the patterns that keep communication reliable.",
  icon: "api",
  order: 7,
  concepts: [
    {
      id: "rest-apis",
      title: "REST APIs",
      moduleId: "rest-apis",
      keywords: ["REST", "RESTful", "resources"],
    },
    {
      id: "graphql",
      title: "GraphQL",
      moduleId: "graphql",
    },
    {
      id: "grpc-web",
      title: "gRPC-Web",
      moduleId: "grpc-web",
      keywords: ["gRPC", "protobuf", "Protocol Buffers"],
    },
    {
      id: "websockets",
      title: "WebSockets",
      moduleId: "websockets",
      keywords: ["real-time", "socket"],
    },
    {
      id: "server-sent-events",
      title: "Server-Sent Events (SSE)",
      moduleId: "server-sent-events",
      keywords: ["SSE", "EventSource", "streaming"],
    },
    {
      id: "http-protocol",
      title: "HTTP Protocol",
      moduleId: "http-protocol",
      keywords: ["HTTP", "HTTP/2", "HTTP/3", "status codes"],
    },
    {
      id: "api-gateway",
      title: "API Gateway",
      keywords: ["reverse proxy", "edge", "Kong", "Envoy"],
      moduleId: "api-gateway",
    },
    {
      id: "backend-for-frontend",
      title: "Backend for Frontend (BFF)",
      moduleId: "backend-for-frontend",
      keywords: ["BFF"],
    },
    {
      id: "api-versioning",
      title: "API Versioning",
      moduleId: "api-versioning",
    },
    {
      id: "openapi-specification",
      title: "OpenAPI Specification",
      moduleId: "openapi-specification",
      keywords: ["Swagger", "OAS"],
    },
    {
      id: "request-cancellation",
      title: "Request Cancellation",
      moduleId: "request-cancellation",
      keywords: ["AbortController", "abort"],
    },
    {
      id: "retry-and-exponential-backoff",
      title: "Retry and Exponential Backoff",
      moduleId: "retry-and-exponential-backoff",
      keywords: ["retry and backoff", "jitter"],
    },
    {
      id: "rate-limiting",
      title: "Rate Limiting",
      moduleId: "rate-limiting",
      keywords: ["429", "throttling", "token bucket"],
    },
    {
      id: "pagination",
      title: "Pagination",
      moduleId: "pagination",
      keywords: ["cursor", "offset", "infinite scroll"],
    },
    {
      id: "request-deduplication",
      title: "Request Deduplication",
      moduleId: "request-deduplication",
    },
    {
      id: "idempotency",
      title: "Idempotency",
      moduleId: "idempotency",
      keywords: ["idempotency key", "idempotent"],
    },
    {
      id: "circuit-breaker",
      title: "Circuit Breaker",
      moduleId: "circuit-breaker",
    },
  ],
};
