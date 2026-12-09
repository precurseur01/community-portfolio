type JourneyEvent =
  | 'journey_view'
  | 'journey_switch'
  | 'agency_cta_click'
  | 'agency_lead_submit'
  | 'training_cta_click'
  | 'training_example_open'
  | 'training_apply_start'
  | 'training_apply_step'
  | 'training_application_submit';

export function trackJourney(event: JourneyEvent, parameters: Record<string, string>) {
  const { gtag } = window as Window & {
    gtag?: (command: 'event', name: JourneyEvent, fields: Record<string, string>) => void;
  };
  try {
    gtag?.('event', event, parameters);
  } catch {
    // Analytics must never interrupt navigation or form confirmation.
  }
}
