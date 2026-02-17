import { keyBy } from "es-toolkit";
import { Checkbox, Radio, styled } from "@mui/material";
import type { FlowState } from "../types/flowState.type";

export const BlackRadio = styled(Radio)({
  "&.Mui-checked": {
    color: "black",
  },
});

export const BlackCheckbox = styled(Checkbox)({
  "&.Mui-checked": {
    color: "black",
  },
});

export const RadioSx = {
  userSelect: "none",
  width: "340px",
  minHeight: "44px",
  height: "auto",
};

export const checkboxSx = {
  userSelect: "none",
  width: "240px",
  minHeight: "44px",
  height: "auto",
};

export const FieldSx = {
  width: "438px",
  minHeight: "70px",
  height: "auto",
};

export const StepType = {
  TEMPLATE_SELECTION: "TEMPLATE_SELECTION",
  CHANNEL_SELECTION: "CHANNEL_SELECTION",
  SMS_MESSAGE: "SMS_MESSAGE",
  EMAIL_MESSAGE: "EMAIL_MESSAGE",
  WHATSAPP_MESSAGE: "WHATSAPP_MESSAGE",
} as const;

const stepsConfigs = [
  {
    type: StepType.TEMPLATE_SELECTION,
    title: "Seleccion de Plantilla",
    returnFields: "OptionRadioGroup" as const,
    dialogSx: "startingDialogSx" as const,
    id: 1,
  },
  {
    type: StepType.CHANNEL_SELECTION,
    title: "Seleccion de Canales",
    returnFields: "OptionCheckboxGroup" as const,
    dialogSx: "startingDialogSx" as const,
    id: 2,
  },
  {
    type: StepType.SMS_MESSAGE,
    title: "SMS",
    returnFields: "SmsForm" as const,
    dialogSx: "smsMessageDialogSx" as const,
    id: 3,
  },
  {
    type: StepType.EMAIL_MESSAGE,
    title: "Correo Electronico",
    returnFields: "EmailForm" as const,
    dialogSx: "emailMessageDialogSx" as const,
    id: 4,
  },
  {
    type: StepType.WHATSAPP_MESSAGE,
    title: "Whatsapp",
    dialogSx: "smsMessageDialogSx" as const,
    id: 5,
  },
];

export const stepConfigBy = keyBy(stepsConfigs, ({ type }) => type);

export const stepsDefault = [
  {
    type: StepType.TEMPLATE_SELECTION,
    title: "Seleccion de Plantilla",
    returnFields: "OptionRadioGroup",
    id: 1,
  },
  {
    type: StepType.CHANNEL_SELECTION,
    title: "Seleccion de Canales",
    returnFields: "OptionCheckboxGroup",
    id: 2,
  },
  {
    type: StepType.SMS_MESSAGE,
    title: "SMS",
    returnFields: "SmsForm",
    id: 3,
  },
  {
    type: StepType.EMAIL_MESSAGE,
    title: "Correo Electronico",
    returnFields: "EmailForm",
    id: 4,
  },
  {
    type: StepType.WHATSAPP_MESSAGE,
    title: "Whatsapp",
    returnFields: undefined,
    id: 5,
  },
] as const;

export const buttonStyles = {
  start: {
    backgroundColor: "black",
    fontWeight: "normal",
    textTransform: "none",
  } as const,
  back_cancel: {
    fontWeight: "normal",
    textTransform: "none",
    marginRight: 8,
    backgroundColor: "#e3e3e3",
    color: "black",
    borderColor: "#767676",
  } as const,
  next_send: {
    fontWeight: "normal",
    backgroundColor: "#2C2C2C",
    borderColor: "#2C2C2C",
    textTransform: "none",
  } as const,
  exit: {
    fontWeight: "normal",
    backgroundColor: "#9e2035",
    textTransform: "none",
  } as const,
};

export const radioOptions = [
  { value: "Invitacion", label: "Invitacion" },
  { value: "Recordatorio", label: "Recordatorio" },
  { value: "Personalizado", label: "Personalizado" },
] as const;

export const checkboxOptions = [
  { label: "Sms" },
  { label: "Correo electronico" },
  { label: "Whatsapp" },
] as const;

export const startingDialogSx = {
  padding: 2,
  minWidth: 480,
  minHeight: 248,
} as const;

export const smsMessageDialogSx = {
  padding: 2,
  minWidth: 480,
  minHeight: 203,
} as const;

export const emailMessageDialogSx = {
  padding: 2,
  minWidth: 480,
  minHeight: 340,
} as const;

export const confirmDialogSx = {
  padding: 2,
  minWidth: 180,
  minHeight: 100,
} as const;

export const formLabelSx = {
  fontWeight: "bold",
  fontSize: 18,
  marginBottom: 16,
  color: "black",
} as const;

export const dialogButtons = {
  createMessage: "Crear Mensaje",
  back: "Atras",
  cancel: "Cancelar",
  next: "Siguiente",
} as const;

export const flowDefaults: FlowState = {
  currentStep: null,
  templateOption: null,
  channelOptions: [],
  messageDrafts: {
    sms: "",
    email: "",
    whatsapp: "",
  },
};
