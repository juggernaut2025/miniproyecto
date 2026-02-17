import { FormControl, FormLabel } from "@mui/material";
import {
  EmailForm,
  OptionCheckboxGroup,
  OptionRadioGroup,
  SmsForm,
} from "../FormFields";
import { Fragment } from "react/jsx-runtime";
import { formLabelSx } from "../../domain/constants";

interface OptionFormControlProps {
  label: string;
  returnFields?:
    | "OptionRadioGroup"
    | "OptionCheckboxGroup"
    | "SmsForm"
    | "EmailForm";
}

export const OptionFormControl = (props: OptionFormControlProps) => {
  return (
    <Fragment>
      <FormControl>
        <FormLabel style={formLabelSx}>{props.label}</FormLabel>
        {props.returnFields === "OptionRadioGroup" && <OptionRadioGroup />}
        {props.returnFields === "OptionCheckboxGroup" && (
          <OptionCheckboxGroup />
        )}
        {props.returnFields === "SmsForm" && <SmsForm />}
        {props.returnFields === "EmailForm" && <EmailForm />}
      </FormControl>
    </Fragment>
  );
};
