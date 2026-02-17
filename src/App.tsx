import { Button, Dialog, FormControl, FormLabel } from "@mui/material";
import { Fragment, useState } from "react";
import "./App.css";
import { OptionRadioGroup } from "./components/OptionRadioGroup";

interface DialogState {
  open: boolean;
}

function App() {
  const [dialogState, setDialogState] = useState<DialogState>({
    open: false,
  });

  const handleClickOpenDialog = () => {
    setDialogState({
      open: true,
    });
  };

  const handleCloseDialog = () => {
    setDialogState((prev) => ({
      ...prev,
      open: false,
    }));
  };

  const handleOpenDialog = () => {
    console.log("Siguiente diálogo abierto");
  };

  return (
    <>
      <Fragment>
        <div className="flex justify-center items-center h-screen w-screen">
          <Button
            variant="contained"
            style={{
              backgroundColor: "black",
              fontWeight: "normal",
              textTransform: "none",
            }}
            onClick={() => handleClickOpenDialog()}
          >
            Crear Mensaje
          </Button>
        </div>

        <Dialog
          open={dialogState.open}
          onClose={handleCloseDialog}
          slotProps={{
            paper: {
              sx: { padding: 2, minWidth: 480, minHeight: 248 },
            },
          }}
        >
          <FormControl>
            <FormLabel
              style={{
                fontWeight: "bold",
                fontSize: 18,
                marginBottom: 16,
                color: "black",
              }}
            >
              Seleccion de Plantilla
            </FormLabel>
            <OptionRadioGroup />
          </FormControl>
          <div className="flex justify-end mt-4">
            <Button
              variant="outlined"
              style={{
                fontWeight: "normal",
                textTransform: "none",
                marginRight: 8,
                backgroundColor: "#e3e3e3",
                color: "black",
                borderColor: "#767676",
              }}
              onClick={handleCloseDialog}
            >
              Cancelar
            </Button>
            <Button
              variant="contained"
              style={{
                fontWeight: "normal",
                backgroundColor: "#2C2C2C",
                borderColor: "#2C2C2C",
                textTransform: "none",
              }}
              onClick={handleOpenDialog}
            >
              Siguiente
            </Button>
          </div>
        </Dialog>
      </Fragment>
    </>
  );
}

export default App;
