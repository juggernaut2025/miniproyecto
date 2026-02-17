import { Button, Dialog, DialogContent } from "@mui/material";
import { Fragment, useState } from "react";
import "./App.css";
import { OptionFormControl } from "./components/OptionFormControl";
import { useFlow } from "./components/FlowProvider";
import type { Step } from "./domain/types/steps.type";
import type { ChannelOption } from "./domain/types/flowState.type";
import {
  stepConfigBy,
  buttonStyles,
  startingDialogSx,
  smsMessageDialogSx,
  dialogButtons,
  confirmDialogSx,
  emailMessageDialogSx,
  whatsappMessageDialogSx,
  summaryDialogSx,
  summaryDialogContentSx,
} from "./domain/constants";

interface DialogState {
  open: boolean;
}

interface ConfirmmDialog {
  open: boolean;
}

interface FormState {
  title: string;
  returnFields?:
    | "OptionRadioGroup"
    | "OptionCheckboxGroup"
    | "SmsForm"
    | "EmailForm"
    | "WhatsAppForm";
  dialogSx?:
    | "startingDialogSx"
    | "smsMessageDialogSx"
    | "emailMessageDialogSx"
    | "whatsappMessageDialogSx";
}

const dialogSxMap = {
  startingDialogSx,
  smsMessageDialogSx,
  emailMessageDialogSx,
  whatsappMessageDialogSx,
} as const;

const channelOrder: ChannelOption[] = ["Sms", "Correo electronico", "Whatsapp"];

const channelToStep: Record<ChannelOption, Step> = {
  Sms: "SMS_MESSAGE",
  "Correo electronico": "EMAIL_MESSAGE",
  Whatsapp: "WHATSAPP_MESSAGE",
};

function App() {
  const { flowState } = useFlow();

  const [currentStep, setCurrentStep] = useState<Step | null>(null);
  const [channelStepIndex, setChannelStepIndex] = useState(0);

  const [dialogState, setDialogState] = useState<DialogState>({
    open: false,
  });

  const [summaryDialogState, setSummaryDialogState] = useState<DialogState>({
    open: false,
  });

  const [confirmDialogState, setConfirmDialogState] = useState<ConfirmmDialog>({
    open: false,
  });

  const [formState, setFormState] = useState<FormState>({
    title: "",
    returnFields: undefined,
  });

  const handleCloseDialog = (event: any, reason: any) => {
    if (
      (reason === "backdropClick" && currentStep !== "TEMPLATE_SELECTION") ||
      (reason === "escapeKeyDown" && currentStep !== "TEMPLATE_SELECTION")
    ) {
      setConfirmDialogState((prev) => ({
        ...prev,
        open: true,
      }));
      return;
    }
    setDialogState((prev) => ({
      ...prev,
      open: false,
    }));
  };

  const handleOpenDialog = (step: Step) => {
    setCurrentStep(step);
    setFormState({
      title: stepConfigBy[step].title,
      returnFields: stepConfigBy[step].returnFields,
      dialogSx: stepConfigBy[step].dialogSx,
    });
    setDialogState((prev) => ({
      ...prev,
      open: true,
    }));
  };

  const handleOpenSummaryDialog = () => {
    setDialogState((prev) => ({
      ...prev,
      open: false,
    }));
    setSummaryDialogState({
      open: true,
    });
  };

  const selectedChannels = channelOrder.filter((channel) =>
    flowState.channelOptions.includes(channel),
  );
  const channelSteps = selectedChannels.map(
    (channel) => channelToStep[channel],
  );

  const handleNext = () => {
    if (currentStep === "TEMPLATE_SELECTION") {
      handleOpenDialog("CHANNEL_SELECTION");
    } else if (currentStep === "CHANNEL_SELECTION") {
      if (channelSteps.length > 0) {
        setChannelStepIndex(0);
        handleOpenDialog(channelSteps[0]);
      }
    } else if (currentStep === channelSteps[channelSteps.length - 1]) {
      setDialogState((prev) => ({ ...prev, open: false }));
      handleOpenSummaryDialog();
    } else {
      const nextIndex = channelStepIndex + 1;
      if (nextIndex < channelSteps.length) {
        setChannelStepIndex(nextIndex);
        handleOpenDialog(channelSteps[nextIndex]);
      } else {
        setDialogState((prev) => ({ ...prev, open: false }));
      }
    }
  };

  const handleBack = () => {
    if (currentStep === "CHANNEL_SELECTION") {
      handleOpenDialog("TEMPLATE_SELECTION");
    } else {
      if (channelStepIndex > 0) {
        const prevIndex = channelStepIndex - 1;
        setChannelStepIndex(prevIndex);
        handleOpenDialog(channelSteps[prevIndex]);
      } else {
        handleOpenDialog("CHANNEL_SELECTION");
      }
    }
  };

  return (
    <Fragment>
      <div className="flex justify-center items-center h-screen w-screen">
        <Button
          variant="contained"
          style={buttonStyles.start}
          onClick={() => handleOpenDialog("TEMPLATE_SELECTION")}
        >
          {dialogButtons.createMessage}
        </Button>
      </div>
      <Dialog
        open={dialogState.open}
        onClose={(event, reason) => handleCloseDialog(event, reason)}
        slotProps={{
          paper: {
            sx: formState.dialogSx
              ? dialogSxMap[formState.dialogSx]
              : startingDialogSx,
          },
        }}
      >
        <OptionFormControl
          label={formState.title}
          returnFields={formState.returnFields}
        />
        <div className="flex justify-end mt-4">
          {currentStep === "TEMPLATE_SELECTION" ? (
            <Button
              variant="outlined"
              style={buttonStyles.back_cancel}
              onClick={() => handleCloseDialog(undefined, "cancel")}
            >
              {dialogButtons.cancel}
            </Button>
          ) : (
            <Button
              variant="outlined"
              style={buttonStyles.back_cancel}
              onClick={handleBack}
            >
              {dialogButtons.back}
            </Button>
          )}
          <Button
            variant="contained"
            style={buttonStyles.next_send}
            onClick={
              currentStep === channelSteps[channelSteps.length - 1]
                ? handleOpenSummaryDialog
                : handleNext
            }
          >
            {currentStep === channelSteps[channelSteps.length - 1]
              ? dialogButtons.send
              : dialogButtons.next}
          </Button>
        </div>
      </Dialog>
      <Dialog
        open={confirmDialogState.open}
        onClose={() =>
          setConfirmDialogState((prev) => ({
            ...prev,
            open: false,
          }))
        }
        slotProps={{
          paper: {
            sx: confirmDialogSx,
          },
        }}
      >
        <div className="p-4">
          <p className="text-lg font-bold mb-4">
            ¿Estas seguro de que deseas salir? Se perderan los cambios no
            guardados
          </p>
          <div className="flex justify-end">
            <Button
              variant="outlined"
              style={buttonStyles.back_cancel}
              onClick={() =>
                setConfirmDialogState((prev) => ({
                  ...prev,
                  open: false,
                }))
              }
            >
              Cancelar
            </Button>
            <Button
              variant="contained"
              style={buttonStyles.exit}
              onClick={() => {
                setConfirmDialogState((prev) => ({
                  ...prev,
                  open: false,
                }));
                setDialogState((prev) => ({
                  ...prev,
                  open: false,
                }));
              }}
            >
              Salir
            </Button>
          </div>
        </div>
      </Dialog>
      <Dialog
        open={summaryDialogState.open}
        onClose={() =>
          setSummaryDialogState((prev) => ({
            ...prev,
            open: false,
          }))
        }
        slotProps={{
          paper: {
            sx: summaryDialogSx,
          },
        }}
      >
        <DialogContent sx={summaryDialogContentSx}>
          <p className="text-lg font-bold mb-4">Resumen</p>
          <p>Resumen de mensajes no implementado</p>

          <div
            style={{
              marginTop: "auto",
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <Button
              variant="outlined"
              style={buttonStyles.back_cancel}
              onClick={() =>
                setSummaryDialogState((prev) => ({
                  ...prev,
                  open: false,
                }))
              }
            >
              Cerrar
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </Fragment>
  );
}

export default App;
