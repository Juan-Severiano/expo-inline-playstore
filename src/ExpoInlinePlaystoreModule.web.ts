import { registerWebModule, NativeModule } from 'expo';

import { ExpoInlinePlaystoreModuleEvents } from './ExpoInlinePlaystore.types';

class ExpoInlinePlaystoreModule extends NativeModule<ExpoInlinePlaystoreModuleEvents> {
  PI = Math.PI;
  async setValueAsync(value: string): Promise<void> {
    this.emit('onChange', { value });
  }
  hello() {
    return 'Hello world! 👋';
  }
}

export default registerWebModule(ExpoInlinePlaystoreModule, 'ExpoInlinePlaystoreModule');
