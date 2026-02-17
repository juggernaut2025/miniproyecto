import {
  FormControlLabel,
  FormGroup,
  RadioGroup,
  TextField,
} from "@mui/material";
import {
  BlackRadio,
  RadioSx,
  radioOptions,
  checkboxOptions,
  checkboxSx,
  BlackCheckbox,
  FieldSx,
} from "../../domain/constants";
import { useFlow } from "../FlowProvider";
import { Fragment } from "react/jsx-runtime";

export const OptionRadioGroup = () => {
  const { flowState, setFlowState } = useFlow();

  const handleChange = (_event: any, value: any) => {
    setFlowState({
      ...flowState,
      templateOption: value,
    });
  };

  return (
    <RadioGroup
      value={flowState.templateOption ?? radioOptions[0].value}
      onChange={handleChange}
      name="radio-buttons-group"
    >
      {radioOptions.map((option) => (
        <FormControlLabel
          key={option.value}
          value={option.value}
          control={<BlackRadio />}
          label={option.label}
          sx={RadioSx}
        />
      ))}
    </RadioGroup>
  );
};

export const OptionCheckboxGroup = () => {
  const { flowState, setFlowState } = useFlow();

  const handleChange = (label: any, checked: boolean) => {
    if (checked) {
      setFlowState({
        ...flowState,
        channelOptions: [...flowState.channelOptions, label],
      });
    } else {
      const index = flowState.channelOptions.indexOf(label);
      const updatedChannels = [...flowState.channelOptions];
      updatedChannels.splice(index, 1);

      setFlowState({
        ...flowState,
        channelOptions: updatedChannels,
      });
    }
  };

  return (
    <FormGroup>
      {checkboxOptions.map((option) => (
        <FormControlLabel
          key={option.label}
          control={
            <BlackCheckbox
              checked={flowState.channelOptions.includes(option.label)}
              onChange={(_e: any, checked: any) =>
                handleChange(option.label, checked)
              }
            />
          }
          label={option.label}
          sx={checkboxSx}
        />
      ))}
    </FormGroup>
  );
};

export const SmsForm = () => {
  return (
    <Fragment>
      <label style={{ display: "block", marginBottom: "8px" }}>Mensaje</label>
      <TextField
        placeholder="Escribe mensaje"
        variant="outlined"
        sx={FieldSx}
        autoFocus
        onFocus={(event) => event.target.select()}
      />
    </Fragment>
  );
};

export const EmailForm = () => {
  return (
    <Fragment>
      <label style={{ display: "block", marginBottom: "8px" }}>Asunto</label>
      <TextField placeholder="Escribe asunto" variant="outlined" sx={FieldSx} />
      <label
        style={{ display: "block", marginBottom: "8px", marginTop: "16px" }}
      >
        Mensaje
      </label>
      <TextField
        placeholder="Escribe mensaje"
        variant="outlined"
        sx={FieldSx}
        multiline
        rows={4}
        style={{ marginBottom: "16px" }}
      />
    </Fragment>
  );
};

export const WhatsAppForm = () => {
  return (
    <Fragment>
      <label style={{ display: "block", marginBottom: "8px" }}>Mensaje</label>
      <TextField
        placeholder="Escribe mensaje"
        variant="outlined"
        sx={FieldSx}
      />
    </Fragment>
  );
};
