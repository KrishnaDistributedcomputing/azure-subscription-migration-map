import { newTrainingProgress, trainingProgressSchema, trainingStorageKey } from "./business-training";
import { createDeviceTrainingStore, type DeviceStorage } from "./device-training-store";

export function createTrainingStore(storage?: DeviceStorage | null) {
  return createDeviceTrainingStore({ key: trainingStorageKey, schema: trainingProgressSchema, initial: newTrainingProgress }, storage);
}
