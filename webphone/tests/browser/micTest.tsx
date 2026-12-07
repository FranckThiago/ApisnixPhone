import { createRoot } from 'react-dom/client';
import { Mic } from 'lucide-react';
import { AudioBlock, MicTest } from '../../src/features/settings/AudioSettings';
import '../../src/styles/tokens.css';
import '../../src/styles/app.css';

/** Local preview of the microphone test and of "record ten seconds and hear myself": the demo hides them. */
createRoot(document.getElementById('root')!).render(
  <main style={{ width: 'min(520px, 100%)', margin: '24px auto', padding: 16, boxSizing: 'border-box' }}>
    <AudioBlock icon={<Mic size={15} />} title="Micro" hint="Aperçu local du test du micro.">
      <MicTest onAllowed={() => undefined} />
    </AudioBlock>
  </main>,
);
