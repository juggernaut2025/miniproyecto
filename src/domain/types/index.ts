import type { StepType } from "../constants";

export type Step = (typeof StepType)[keyof typeof StepType];
