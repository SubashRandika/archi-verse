import { createHmac, createPublicKey, verify } from "node:crypto";
import { FORGED, JWT, NONE_HEADER, PUBLIC_KEY } from "./text/shared";

/** The module says its tokens are real. These tests keep that true. */

const decode = (part: string): Record<string, unknown> =>
  JSON.parse(Buffer.from(part, "base64url").toString("utf8")) as Record<string, unknown>;

const key = createPublicKey({ key: { ...PUBLIC_KEY }, format: "jwk" });
const isSigned = (header: string, payload: string, signature: string) =>
  verify(
    "sha256",
    Buffer.from(`${header}.${payload}`),
    { key, dsaEncoding: "ieee-p1363" },
    Buffer.from(signature, "base64url"),
  );

describe("the JWT module's tokens", () => {
  it("has a JWT that its public key verifies", () => {
    expect(decode(JWT.header)).toEqual({ typ: "at+jwt", alg: "ES256", kid: PUBLIC_KEY.kid });
    expect(decode(JWT.payload)).toMatchObject({ sub: "24400320", scope: "orders:read" });
    expect(isSigned(JWT.header, JWT.payload, JWT.signature)).toBe(true);
  });

  it("is as long as the text says: 414 characters, with a 64-byte signature", () => {
    expect(`${JWT.header}.${JWT.payload}.${JWT.signature}`).toHaveLength(414);
    expect(Buffer.from(JWT.signature, "base64url")).toHaveLength(64);
  });

  it("stops verifying when only the scope is edited", () => {
    expect(decode(JWT.editedPayload)).toEqual({ ...decode(JWT.payload), scope: "orders:write" });
    expect(isSigned(JWT.header, JWT.editedPayload, JWT.signature)).toBe(false);
  });

  it("forges the scenarios' tokens the way they say", () => {
    expect(decode(NONE_HEADER)).toEqual({ typ: "at+jwt", alg: "none" });
    expect(decode(FORGED.header)).toEqual({ typ: "at+jwt", alg: "HS256" });
    expect(
      createHmac("sha256", FORGED.secret)
        .update(`${FORGED.header}.${FORGED.payload}`)
        .digest("base64url"),
    ).toBe(FORGED.signature);
  });
});
