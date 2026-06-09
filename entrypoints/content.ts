
import { detectCredibleForm, mapNoteToFields, applyAutofill } from '../lib/fieldMapper';
import type { ExtensionMessage, ClinicalNote } from '../lib/schemas';

export default defineContentScript({
  matches: [
    'https://*.crediblebh.com/*',
    'https://*.thecrediblesolution.com/*',
    'http://localhost/*',
  ],
  main() {
    // Notify background that this is a supported EHR page
    if (detectCredibleForm()) {
      chrome.runtime.sendMessage({
        type: 'RECORDING_STARTED', // reuse as "form detected" signal
        payload: { formDetected: true, url: window.location.href },
      });
    }

    // Listen for autofill commands from background
    chrome.runtime.onMessage.addListener(
      (message: ExtensionMessage, _sender, sendResponse) => {
        if (message.type !== 'AUTOFILL_REQUEST') return;

        try {
          const { note } = message.payload as { note: ClinicalNote };
          const fields = mapNoteToFields(note);
          const count = applyAutofill(fields);
          sendResponse({ type: 'AUTOFILL_COMPLETE', payload: { count } });
        } catch (err) {
          sendResponse({ type: 'ERROR', error: String(err) });
        }

        return true;
      }
    );
  },
});
