import { NativeModule, requireNativeModule } from 'expo';

import { ExpoInlinePlaystoreModuleEvents } from './ExpoInlinePlaystore.types';

declare class ExpoInlinePlaystoreModule extends NativeModule<ExpoInlinePlaystoreModuleEvents> {
  PI: number;
  hello(): string;
  setValueAsync(value: string): Promise<void>;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<ExpoInlinePlaystoreModule>('ExpoInlinePlaystore');
