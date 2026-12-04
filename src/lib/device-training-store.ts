import type { ZodType } from "zod";

export type DeviceStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;
export type TrainingSnapshot<T> = { progress: T; status: "ready" | "saved" | "unsaved" | "invalid"; error: string };

export function createDeviceTrainingStore<T>({ key, schema, initial }: { key: string; schema: ZodType<T>; initial: () => T }, injectedStorage?: DeviceStorage | null) {
  const serverSnapshot: TrainingSnapshot<T> = { progress: initial(), status: "ready", error: "" };
  const listeners = new Set<() => void>();
  let storage: DeviceStorage | null = null;
  let raw: string | null = null;
  let snapshot: TrainingSnapshot<T> = { progress: initial(), status: "ready", error: "" };
  const notify = () => listeners.forEach(listener => listener());
  function load() {
    if (!storage) return;
    try {
      raw = storage.getItem(key);
      snapshot = { progress: raw === null ? initial() : schema.parse(JSON.parse(raw)), status: raw === null ? "ready" : "saved", error: "" };
    } catch (error) {
      snapshot = { ...snapshot, status: "invalid", error: `Stored training data could not be read. It has not been overwritten. Download a backup or clear only training data to restart. ${error instanceof Error ? error.message : "Device storage failed."}` };
    }
  }
  try {
    storage = injectedStorage === undefined ? (typeof window === "undefined" ? null : window.localStorage) : injectedStorage;
    if (storage) load();
    else snapshot = { ...snapshot, status: "unsaved", error: "Device storage is unavailable. Work stays in memory and will be lost on refresh. Download a backup before leaving." };
  } catch (error) {
    snapshot = { ...snapshot, status: "unsaved", error: `Device storage is unavailable. Work stays in memory; download a backup before leaving. ${error instanceof Error ? error.message : "Storage access failed."}` };
  }
  const onStorage = (event: StorageEvent) => {
    if ((event.key === key || event.key === null) && event.storageArea === storage) {
      if (snapshot.status === "unsaved") snapshot = { ...snapshot, error: "Training data changed in another tab. This tab's unsaved work was preserved in memory. Download a backup before refreshing or continuing to edit." };
      else load();
      notify();
    }
  };
  return {
    getSnapshot: () => snapshot,
    getServerSnapshot: () => serverSnapshot,
    subscribe(listener: () => void) {
      listeners.add(listener);
      if (injectedStorage === undefined && typeof window !== "undefined") window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(listener);
        if (injectedStorage === undefined && typeof window !== "undefined") window.removeEventListener("storage", onStorage);
      };
    },
    update(change: (progress: T) => T) {
      if (snapshot.status === "invalid") return false;
      const result = schema.safeParse(change(snapshot.progress));
      if (!result.success) {
        snapshot = { ...snapshot, error: `This training entry is invalid: ${result.error.issues.map(issue => issue.message).join(" ")}` };
        notify();
        return false;
      }
      try {
        if (!storage) throw new Error("Device storage is unavailable.");
        storage.setItem(key, JSON.stringify(result.data));
        snapshot = { progress: result.data, status: "saved", error: "" };
      } catch (error) {
        snapshot = { progress: result.data, status: "unsaved", error: `Your changes could not be saved to this device. Work stays in memory; download a backup before closing or refreshing. ${error instanceof Error ? error.message : "Storage write failed."}` };
      }
      notify();
      return true;
    },
    exportData() {
      if (snapshot.status === "invalid") {
        if (raw === null) throw new Error("Stored training data is inaccessible, so its backup is unavailable. Existing device data has not been modified.");
        return raw;
      }
      return JSON.stringify(snapshot.progress, null, 2);
    },
    reset() {
      try {
        if (storage) storage.removeItem(key);
        raw = null;
        snapshot = { progress: initial(), status: storage ? "ready" : "unsaved",
          error: storage ? "" : "Device storage is unavailable. New work stays in memory; download a backup before leaving." };
        notify();
        return true;
      } catch (error) {
        snapshot = { ...snapshot, error: `Training data could not be cleared. Other device data is unchanged. ${error instanceof Error ? error.message : "Storage removal failed."}` };
        notify();
        return false;
      }
    }
  };
}
