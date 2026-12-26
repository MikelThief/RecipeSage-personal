import { afterEach, describe, expect, it, vi } from "vitest";
import { createUuid } from "./createUuid";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("createUuid", () => {
  it("generates a v4 UUID without crypto.randomUUID", () => {
    const getRandomValues = vi.fn((bytes: Uint8Array) => bytes.fill(0xff));
    vi.stubGlobal("crypto", { getRandomValues });

    expect(createUuid()).toBe("ffffffff-ffff-4fff-bfff-ffffffffffff");
    expect(getRandomValues).toHaveBeenCalledOnce();
    expect(getRandomValues.mock.calls[0][0]).toHaveLength(16);
  });

  it("does not fall back to insecure randomness when random bytes fail", () => {
    vi.stubGlobal("crypto", {
      getRandomValues: () => {
        throw new Error("Randomness unavailable");
      },
    });

    expect(() => createUuid()).toThrow("Randomness unavailable");
  });
});
