import { describe, expect, it } from "vitest";
import { modules } from "./index";
import { forgetFailedLoads } from "@/lib/load-once";
import { loadableModuleIds, loadModule } from "./loaders";

describe("module loaders", () => {
  it("can load exactly the modules in the registry", () => {
    expect([...loadableModuleIds].sort()).toEqual(Object.keys(modules).sort());
  });

  it("loads each module's structure", async () => {
    for (const id of loadableModuleIds) {
      await expect(loadModule(id)).resolves.toBe(modules[id]);
    }
  });

  it("loads a module once and remembers it for React's use()", async () => {
    const first = loadModule("api-gateway");
    expect(loadModule("api-gateway")).toBe(first);
    await first;
    expect(first).toMatchObject({ status: "fulfilled", value: modules["api-gateway"] });
  });

  it("keeps a failed load (so use() throws it) until failed loads are forgotten", async () => {
    const failed = loadModule("no-such-module");
    await expect(failed).rejects.toThrow('Unknown learning module "no-such-module"');
    expect(failed).toMatchObject({ status: "rejected" });
    expect(loadModule("no-such-module")).toBe(failed);

    const loaded = loadModule("websockets");
    await loaded;
    forgetFailedLoads();
    const retried = loadModule("no-such-module");
    expect(retried).not.toBe(failed);
    await expect(retried).rejects.toThrow();
    expect(loadModule("websockets")).toBe(loaded);
  });
});
