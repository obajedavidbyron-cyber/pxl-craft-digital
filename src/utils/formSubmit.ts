export interface FormSubmissionResult {
  status: 'sent' | 'unconfigured' | 'error';
  method: 'formspree' | 'direct';
  message: string;
}

/**
 * Handles form dispatch transparently.
 * If VITE_FORMSPREE_ENDPOINT is configured, submits payload via Formspree API.
 * If not configured, reports that the endpoint is not set up and directs to WhatsApp/Email.
 */
export async function submitInquiryForm(
  data: Record<string, any>
): Promise<FormSubmissionResult> {
  const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

  if (endpoint && typeof endpoint === 'string' && endpoint.trim().startsWith('http')) {
    try {
      const response = await fetch(endpoint.trim(), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...data,
          submittedAt: new Date().toISOString(),
          source: 'PixelCraft Digital Website',
        }),
      });

      if (response.ok) {
        return {
          status: 'sent',
          method: 'formspree',
          message: 'Your inquiry has been successfully transmitted via our form endpoint.',
        };
      } else {
        const errorData = await response.json().catch(() => ({}));
        return {
          status: 'error',
          method: 'formspree',
          message: errorData.error || 'The form endpoint returned an error. Please contact us via WhatsApp or Email.',
        };
      }
    } catch (err: any) {
      return {
        status: 'error',
        method: 'formspree',
        message: err?.message || 'Network error while contacting the form server. Please send via WhatsApp or Email.',
      };
    }
  }

  // No form endpoint configured in environment
  return {
    status: 'unconfigured',
    method: 'direct',
    message: 'No external form endpoint is configured in VITE_FORMSPREE_ENDPOINT. Your inquiry has been compiled and is ready to send directly via WhatsApp or your Email client.',
  };
}
