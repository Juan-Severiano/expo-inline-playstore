import * as React from 'react';

import { ExpoInlinePlaystoreViewProps } from './ExpoInlinePlaystore.types';

export default function ExpoInlinePlaystoreView(props: ExpoInlinePlaystoreViewProps) {
  return (
    <div>
      <iframe
        style={{ flex: 1 }}
        src={props.url}
        onLoad={() => props.onLoad({ nativeEvent: { url: props.url } })}
      />
    </div>
  );
}
