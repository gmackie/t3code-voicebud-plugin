import { describe, expect, test } from "bun:test";
import { DeliveryLedger, bindRecording } from "./protocol.ts";

describe("VoiceBud local bridge protocol", () => {
  test("binds a recording to an explicit composer target", () => {
    expect(bindRecording({ recordingId: "rec-1", target: { threadId: "thread-1", draftId: "draft-1" }, issuedAt: 1_000 }, 1_001).target.threadId).toBe("thread-1");
    expect(() => bindRecording({ recordingId: "rec-1", target: { threadId: "", draftId: "draft-1" }, issuedAt: 1_000 }, 1_001)).toThrow();
  });

  test("accepts ordered transcript deliveries once and rejects replay or gaps", () => {
    const ledger = new DeliveryLedger();
    expect(ledger.accept({ recordingId: "rec-1", sequence: 1, text: "hello", final: false })).toBe(true);
    expect(ledger.accept({ recordingId: "rec-1", sequence: 1, text: "hello", final: false })).toBe(false);
    expect(ledger.accept({ recordingId: "rec-1", sequence: 3, text: "world", final: true })).toBe(false);
    expect(ledger.accept({ recordingId: "rec-1", sequence: 2, text: " world", final: true })).toBe(true);
  });
});
