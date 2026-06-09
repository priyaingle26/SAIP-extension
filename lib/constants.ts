// ─── SAIP Backend Configuration ─────────────────────────────────────────────
// Update SAIP_BASE_URL to match your deployed backend URL.

export const SAIP_BASE_URL =
  (import.meta.env?.VITE_SAIP_API_URL as string) || 'http://localhost:8000';

export const SAIP_ENDPOINTS = {
  transcribe: `${SAIP_BASE_URL}/transcribe`,
  generate: `${SAIP_BASE_URL}/generate`,
  encounters: `${SAIP_BASE_URL}/encounters`,
  encounter: (id: string) => `${SAIP_BASE_URL}/encounters/${id}`,
  notes: (id: string) => `${SAIP_BASE_URL}/notes/${id}`,
  login: `${SAIP_BASE_URL}/auth/login`,
  me: `${SAIP_BASE_URL}/auth/me`,
} as const;

// ─── Supported EHR Domains ───────────────────────────────────────────────────

export const SUPPORTED_EHR_DOMAINS = [
  'crediblebh.com',
  'thecrediblesolution.com',
  'localhost', // development/test
] as const;

// ─── Storage Keys ────────────────────────────────────────────────────────────

export const STORAGE_KEYS = {
  authToken: 'saip_auth_token',
  currentUser: 'saip_current_user',
  currentEncounter: 'saip_current_encounter',
  encounters: 'saip_encounters',
} as const;

// ─── Credible EHR Field Selectors (Phase 1) ──────────────────────────────────
// These selectors target Credible BH's standard note form fields.
// Add/adjust based on the specific Credible version in use.

export const CREDIBLE_SELECTORS = {
  subjective: [
    '#subjectiveField',
    'textarea[name="subjective"]',
    'textarea[data-field="subjective"]',
    '#txtSubjective',
    '.subjective-field textarea',
  ],
  objective: [
    '#objectiveField',
    'textarea[name="objective"]',
    'textarea[data-field="objective"]',
    '#txtObjective',
    '.objective-field textarea',
  ],
  assessment: [
    '#assessmentField',
    'textarea[name="assessment"]',
    'textarea[data-field="assessment"]',
    '#txtAssessment',
    '.assessment-field textarea',
  ],
  plan: [
    '#planField',
    'textarea[name="plan"]',
    'textarea[data-field="plan"]',
    '#txtPlan',
    '.plan-field textarea',
  ],
  chiefComplaint: [
    '#chiefComplaintField',
    'textarea[name="chief_complaint"]',
    '#txtChiefComplaint',
  ],
  mentalStatusExam: [
    '#mentalStatusField',
    'textarea[name="mental_status"]',
    '#txtMSE',
  ],
  riskAssessment: [
    '#riskField',
    'textarea[name="risk_assessment"]',
    '#txtRisk',
  ],
  interventions: [
    '#interventionsField',
    'textarea[name="interventions"]',
    '#txtInterventions',
  ],
  goals: ['#goalsField', 'textarea[name="goals"]', '#txtGoals'],
} as const;
