import type { Step } from "./steps.type";

export type TemplateOption = "Invitacion" | "Recordatorio" | "Personalizado";

export type ChannelOption = "Sms" | "Correo electronico" | "Whatsapp";

export interface MessageDrafts {
  sms: string;
  email: string;
  whatsapp: string;
}

export interface FlowState {
  currentStep: Step | null;
  templateOption: TemplateOption | null;
  channelOptions: ChannelOption[];
  messageDrafts: MessageDrafts;
}

export interface FlowContextValue {
  flowState: FlowState;
  setFlowState: (next: FlowState) => void;
}
