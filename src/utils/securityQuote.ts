import type { ServiceSlug } from './routing';

export interface SecurityRequestInput {
  contactName: string;
  companyName: string;
  phone: string;
  email: string;
  siteLocation: string;
  service: ServiceSlug | '';
  siteAuditRequested: boolean;
  notes: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof SecurityRequestInput, string>>;
}

export function validateSecurityRequest(input: SecurityRequestInput): ValidationResult {
  const errors: Partial<Record<keyof SecurityRequestInput, string>> = {};

  if (!input.contactName.trim() || input.contactName.trim().length < 2) {
    errors.contactName = 'Enter the operations or procurement contact name.';
  }

  if (!input.companyName.trim() || input.companyName.trim().length < 2) {
    errors.companyName = 'Enter the organization, estate, or business name.';
  }

  const digits = input.phone.replace(/[^\d+]/g, '');
  if (digits.length < 9 || digits.length > 15) {
    errors.phone = 'Enter a valid operations phone or dispatch line.';
  }

  if (input.email.trim()) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(input.email.trim())) {
      errors.email = 'Enter a valid contact email address.';
    }
  } else {
    errors.email = 'Provide an official email address for security briefing follow-up.';
  }

  if (!input.siteLocation.trim() || input.siteLocation.trim().length < 2) {
    errors.siteLocation = 'Specify the property, facility, or site location.';
  }

  if (!input.service) {
    errors.service = 'Select a primary security service package.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
