import { createContext, useContext, useState, type FC } from "react";
import type { FlowContextValue } from "../../domain/types/flowState.type";
import { flowDefaults } from "../../domain/constants";

const FlowContext = createContext<FlowContextValue>({
  flowState: flowDefaults,
  setFlowState: () => {},
});

interface FlowProviderProps {
  children: any;
}

const FlowProvider: FC<FlowProviderProps> = ({ children }) => {
  const [flowState, setFlowState] = useState(flowDefaults);

  return (
    <FlowContext.Provider value={{ flowState, setFlowState }}>
      {children}
    </FlowContext.Provider>
  );
};

export default FlowProvider;

export const useFlow = () => {
  return useContext(FlowContext);
};
