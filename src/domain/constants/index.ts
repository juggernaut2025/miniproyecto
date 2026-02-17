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
    returnFields: "WhatsAppForm" as const,
    dialogSx: "whatsappMessageDialogSx" as const,
    id: 5,
  },
];

export const stepConfigBy = keyBy(stepsConfigs, ({ type }) => type);
//   {
//     type: StepType.TEMPLATE_SELECTION,
//     title: "Seleccion de Plantilla",
//     returnFields: "OptionRadioGroup",
//     id: 1,
//   },
//   {
//     type: StepType.CHANNEL_SELECTION,
//     title: "Seleccion de Canales",
//     returnFields: "OptionCheckboxGroup",
//     id: 2,
//   },
//   {
//     type: StepType.SMS_MESSAGE,
//     title: "SMS",
//     returnFields: "SmsForm",
//     id: 3,
//   },
//   {
//     type: StepType.EMAIL_MESSAGE,
//     title: "Correo Electronico",
//     returnFields: "EmailForm",
//     id: 4,
//   },
//   {
//     type: StepType.WHATSAPP_MESSAGE,
//     title: "Whatsapp",
//     returnFields: "WhatsAppForm",
//     id: 5,
//   },
// ] as const;

export const templateMessages = {
  invitacion: {
    Sms_Whatsapp: `Hola [Nombre], te invitamos a participar 
    en el proceso de [nombre del proceso/actividad] que se 
    llevará a cabo el [fecha] a las [hora]. Por favor, confirma 
    tu asistencia respondiendo a este mensaje. ¡Te esperamos!`,

    Correo_Electronico_Asunto: `Invitación al proceso de [nombre del proceso]`,

    Correo_Electronico_Mensaje: `
    Estimado/a [Nombre],\\n
    Esperamos que te encuentres bien. A través de este medio, queremos invitarte 
    a participar en el proceso de [nombre del proceso], que se llevará a cabo el 
    [fecha] a las [hora]. El lugar del encuentro será [dirección/sala virtual].\\n
    Tu participación es muy importante para nosotros. Agradeceríamos que confirmes 
    tu asistencia respondiendo a este correo.\\n
    Quedamos atentos a cualquier consulta que puedas tener.\\n
    Cordialmente,\\n
     [Nombre del remitente]\\n
     [Puesto]\\n
     [Empresa/Organización]`,
  },
  recordatorio: {
    Sms_Whatsapp: `Hola [Nombre], te recordamos que 
    el proceso de [nombre del proceso/actividad] al que confirmaste 
    tu asistencia se realizará el [fecha] a las [hora]. ¡Te esperamos puntual!`,

    Correo_Electronico_Asunto: `Recordatorio del proceso de [nombre del proceso]`,

    Correo_Electronico_Mensaje: `
    Estimado/a [Nombre],\\n
    Queremos recordarte que el proceso de [nombre del proceso], al que 
    amablemente confirmaste tu asistencia, se realizará el [fecha] a las [hora].\\n
    El evento tendrá lugar en [dirección/sala virtual]. 
    Si tienes alguna duda o necesitas asistencia previa, no dudes en contactarnos.\\n
    Te esperamos puntual.\\n
    Saludos cordiales,\\n
     [Nombre del remitente]\\n
     [Puesto]\\n
     [Empresa/Organización]`,
  },
  personalizado: {
    Sms_Whatsapp: "",
    Correo_Electronico_Asunto: "",
    Correo_Electronico_Mensaje: "",
  },
} as const;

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

export const whatsappMessageDialogSx = {
  padding: 2,
  minWidth: 480,
  minHeight: 203,
} as const;

export const confirmDialogSx = {
  padding: 2,
  minWidth: 180,
  minHeight: 100,
} as const;

export const summaryDialogSx = {
  padding: 2,
  minWidth: 480,
  minHeight: 300,
} as const;

export const summaryDialogContentSx = {
  display: "flex",
  flexDirection: "column",
  height: "100%",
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
  send: "Enviar",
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
