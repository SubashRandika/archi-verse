import type { CategoryDefinition } from "../types";

export const cachingArchitecture: CategoryDefinition = {
  id: "caching-architecture",
  title: "Caching Architecture",
  shortTitle: "Caching",
  description:
    "Keeping copies of data closer to where they are needed, at every layer from the browser to the database, and keeping those copies correct.",
  icon: "caching",
  order: 9,
  concepts: [
    {
      id: "browser-caching",
      title: "Browser Caching",
      moduleId: "browser-caching",
      keywords: ["browser cache", "HTTP cache"],
    },
    {
      id: "http-cache-control",
      title: "HTTP Cache-Control",
      moduleId: "http-cache-control",
      keywords: ["max-age", "no-store", "headers"],
    },
    {
      id: "etag",
      title: "ETag",
      moduleId: "etag",
      keywords: ["304", "If-None-Match", "conditional request"],
    },
    {
      id: "cdn-caching",
      title: "CDN Caching",
      moduleId: "cdn-caching",
      keywords: ["edge cache", "purge"],
    },
    {
      id: "reverse-proxy-caching",
      title: "Reverse Proxy Caching",
      moduleId: "reverse-proxy-caching",
      keywords: ["NGINX", "Varnish"],
    },
    {
      id: "application-cache",
      title: "Application Cache",
      moduleId: "application-cache",
      keywords: ["memoization"],
    },
    {
      id: "in-memory-caching",
      title: "In-Memory Caching",
      moduleId: "in-memory-caching",
      keywords: ["Redis", "Memcached"],
    },
    {
      id: "service-worker-cache",
      title: "Service Worker Cache",
      moduleId: "service-worker-cache",
      keywords: ["Cache API", "Workbox"],
    },
    {
      id: "cache-first-strategy",
      title: "Cache-First Strategy",
      moduleId: "cache-first-strategy",
    },
    {
      id: "network-first-strategy",
      title: "Network-First Strategy",
      moduleId: "network-first-strategy",
    },
    {
      id: "stale-while-revalidate",
      title: "Stale-While-Revalidate",
      moduleId: "stale-while-revalidate",
      keywords: ["SWR"],
    },
    {
      id: "cache-invalidation",
      title: "Cache Invalidation",
      moduleId: "cache-invalidation",
    },
    {
      id: "cache-expiration",
      title: "Cache Expiration",
      moduleId: "cache-expiration",
      keywords: ["TTL", "LRU", "eviction"],
    },
    {
      id: "distributed-caching",
      title: "Distributed Caching",
      moduleId: "distributed-caching",
      keywords: ["distributed cache", "Redis cluster"],
    },
  ],
};
