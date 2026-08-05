export type ComposerTarget = { threadId: string; draftId: string };
export type RecordingBinding = { recordingId: string; target: ComposerTarget; issuedAt: number };
export type TranscriptDelivery = { recordingId: string; sequence: number; text: string; final: boolean };

export function bindRecording(input: RecordingBinding, now = Date.now()): RecordingBinding {
  if (!input.recordingId || !input.target.threadId || !input.target.draftId) throw new Error("Recording binding requires a recording, thread, and draft");
  if (!Number.isFinite(input.issuedAt) || Math.abs(now - input.issuedAt) > 5 * 60_000) throw new Error("Recording binding is expired");
  return { ...input };
}

export class DeliveryLedger {
  #seen = new Map<string, number>();

  accept(delivery: TranscriptDelivery): boolean {
    if (!delivery.recordingId || !Number.isInteger(delivery.sequence) || delivery.sequence < 1 || typeof delivery.text !== "string") return false;
    const last = this.#seen.get(delivery.recordingId) ?? 0;
    if (delivery.sequence !== last + 1) return false;
    this.#seen.set(delivery.recordingId, delivery.sequence);
    return true;
  }
}
