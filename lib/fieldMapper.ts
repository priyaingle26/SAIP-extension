import { CREDIBLE_SELECTORS } from './constants';
import type { ClinicalNote, FormField } from './schemas';

// ─── Find first matching selector on the current page ────────────────────────
function resolveSelector(candidates: readonly string[]): string | null {
  for (const sel of candidates) {
    if (document.querySelector(sel)) return sel;
  }
  return null;
}

// ─── Map a ClinicalNote to a list of resolved FormFields ─────────────────────
export function mapNoteToFields(note: ClinicalNote): FormField[] {
  const fields: FormField[] = [];

  const mapping: Array<{
    key: keyof typeof CREDIBLE_SELECTORS;
    value: string | undefined;
  }> = [
    { key: 'subjective', value: note.subjective },
    { key: 'objective', value: note.objective },
    { key: 'assessment', value: note.assessment },
    { key: 'plan', value: note.plan },
    { key: 'chiefComplaint', value: note.chiefComplaint },
    { key: 'mentalStatusExam', value: note.mentalStatusExam },
    { key: 'riskAssessment', value: note.riskAssessment },
    { key: 'interventions', value: note.interventions },
    { key: 'goals', value: note.goals },
    // Map raw text to subjective field as a fallback for MVP
    { key: 'subjective', value: note.raw },
  ];

  for (const { key, value } of mapping) {
    if (!value) continue;
    const selector = resolveSelector(CREDIBLE_SELECTORS[key]);
    if (selector) {
      fields.push({ selector, value, label: key });
    }
  }

  return fields;
}

// ─── Inject values into DOM fields and fire change events ────────────────────
export function applyAutofill(fields: FormField[]): number {
  let count = 0;
  for (const field of fields) {
    const el = document.querySelector<HTMLInputElement | HTMLTextAreaElement>(
      field.selector
    );
    if (!el) continue;

    // Set value using native setter to work with React/Vue-controlled inputs
    const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
      el.tagName === 'TEXTAREA'
        ? HTMLTextAreaElement.prototype
        : HTMLInputElement.prototype,
      'value'
    )?.set;

    if (nativeInputValueSetter) {
      nativeInputValueSetter.call(el, field.value);
    } else {
      el.value = field.value;
    }

    // Fire events so EHR framework picks up the change
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    count++;
  }
  return count;
}

// ─── Detect if the current page is a supported EHR note form ─────────────────
export function detectCredibleForm(): boolean {
  // Look for at least one known SOAP field
  const indicators = [
    ...CREDIBLE_SELECTORS.subjective,
    ...CREDIBLE_SELECTORS.objective,
  ];
  return indicators.some((sel) => !!document.querySelector(sel));
}
