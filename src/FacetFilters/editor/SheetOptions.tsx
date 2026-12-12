import React, { createContext, useContext } from 'react';
import { ScrollView } from 'react-native';

import { editorStyles as e } from './editorStyles';

const InSheetContext = createContext(false);

/** Marks the editors below it as shown in the phone sheet. */
export function InSheet({ children }: { children: React.ReactNode }): React.ReactElement {
  return <InSheetContext.Provider value>{children}</InSheetContext.Provider>;
}

/** True when the editor is drawn in the phone sheet. */
export const useInSheet = (): boolean => useContext(InSheetContext);

/** The options of an editor; in the phone sheet they scroll between the fixed rows around them. */
export function SheetOptions({ children, testID }: { children: React.ReactNode; testID: string }): React.ReactElement {
  if (!useContext(InSheetContext)) return <>{children}</>;
  return <ScrollView contentContainerStyle={e.optionsContent} keyboardShouldPersistTaps="handled" style={e.options} testID={testID}>{children}</ScrollView>;
}
