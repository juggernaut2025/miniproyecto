import { FormControlLabel, RadioGroup } from "@mui/material";
import { BlackRadio, RadioSx } from "../../domain/constants";

export const OptionRadioGroup = () => {
  return (
    <RadioGroup defaultValue="Invitacion" name="radio-buttons-group">
      <FormControlLabel
        value="Invitacion"
        control={<BlackRadio />}
        label="Invitacion"
        sx={RadioSx}
      />
      <FormControlLabel
        value="Recordatorio"
        control={<BlackRadio />}
        label="Recordatorio"
        sx={RadioSx}
      />
      <FormControlLabel
        value="Personalizado"
        control={<BlackRadio />}
        label="Personalizado"
        sx={RadioSx}
      />
    </RadioGroup>
  );
};
