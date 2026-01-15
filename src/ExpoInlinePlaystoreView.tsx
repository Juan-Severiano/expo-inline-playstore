import { requireNativeView } from 'expo';
import * as React from 'react';

import { ExpoInlinePlaystoreViewProps } from './ExpoInlinePlaystore.types';

const NativeView: React.ComponentType<ExpoInlinePlaystoreViewProps> =
  requireNativeView('ExpoInlinePlaystore');

export default function ExpoInlinePlaystoreView(props: ExpoInlinePlaystoreViewProps) {
  return <NativeView {...props} />;
}
