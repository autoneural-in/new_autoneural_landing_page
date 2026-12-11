export interface ConsultationFormInput {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  requiredService: string;
  projectDetails: string;
}

export interface ConsultationValidationErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  requiredService?: string;
  projectDetails?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGITS_PATTERN = /^\+?[0-9\s\-().]{7,20}$/;

export function sanitizeConsultationInput(raw: Partial<ConsultationFormInput>): ConsultationFormInput {
  return {
    fullName: typeof raw.fullName === 'string' ? raw.fullName.trim() : '',
    email: typeof raw.email === 'string' ? raw.email.trim() : '',
    phone: typeof raw.phone === 'string' ? raw.phone.trim() : '',
    company: typeof raw.company === 'string' ? raw.company.trim() : '',
    requiredService: typeof raw.requiredService === 'string' ? raw.requiredService.trim() : '',
    projectDetails: typeof raw.projectDetails === 'string' ? raw.projectDetails.trim() : '',
  };
}

export function validateConsultationInput(raw: Partial<ConsultationFormInput>): {
  valid: boolean;
  data: ConsultationFormInput;
  errors: ConsultationValidationErrors;
} {
  const data = sanitizeConsultationInput(raw);
  const errors: ConsultationValidationErrors = {};

  if (data.fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!data.email || !EMAIL_PATTERN.test(data.email)) {
    errors.email = 'Please enter a valid business or personal email address.';
  }

  const digitCount = data.phone.replace(/\D/g, '').length;
  if (!data.phone || !PHONE_DIGITS_PATTERN.test(data.phone) || digitCount < 7) {
    errors.phone = 'Please enter a valid phone or WhatsApp number.';
  }

  if (!data.requiredService) {
    errors.requiredService = 'Please select the service closest to your requirement.';
  }

  if (data.projectDetails.length < 15) {
    errors.projectDetails = 'Please share at least 15 characters describing your goals or workflows.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    data,
    errors,
  };
}
