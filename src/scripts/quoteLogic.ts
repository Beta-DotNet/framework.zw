import { buildWhatsAppUrl } from '@/config/site';
import type { Locale } from '@/i18n/routes';

export type QuoteSizeOption =
  | 'A4'
  | 'A3'
  | 'A2'
  | 'A1'
  | 'A0'
  | 'Custom'
  | 'Need help measuring';

export interface IndividualQuoteInput {
  itemType: string;
  otherItemDetail?: string;
  sizeOption: QuoteSizeOption;
  customWidth?: number | string;
  customHeight?: number | string;
  unit?: 'cm' | 'inches';
  quantity: number | string;
  service: string;
  frameDesign?: string;
  preferences?: string;
  town: string;
  province?: string;
  fulfilment: string;
  notes?: string;
}

export interface CorporateQuoteInput {
  organisationName: string;
  contactPerson: string;
  preferredContactMethod: string;
  itemCategory: string;
  quantity: number | string;
  sizeSchedule: string;
  sizeDetails: string;
  requiredServices: string[];
  preferredCompletionDate?: string;
  town: string;
  fulfilment: string;
  installationRequirements?: string;
  notes?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function validatePositiveNumber(val: number | string | undefined): number | null {
  if (val === undefined || val === null || String(val).trim() === '') return null;
  const parsed = Number(val);
  if (!Number.isFinite(parsed) || parsed <= 0) return null;
  return parsed;
}

export function validatePositiveInteger(val: number | string | undefined): number | null {
  const num = validatePositiveNumber(val);
  if (num === null || !Number.isInteger(num) || num < 1) return null;
  return num;
}

export function validateIndividualQuote(
  input: IndividualQuoteInput,
  locale: Locale = 'en',
): ValidationResult {
  const errors: Record<string, string> = {};
  const isSn = locale === 'sn';

  if (!input.itemType?.trim()) {
    errors.itemType = isSn ? 'Sarudza rudzi rwechinhu.' : 'Please select what you would like framed.';
  }

  if (input.sizeOption === 'Custom') {
    const w = validatePositiveNumber(input.customWidth);
    const h = validatePositiveNumber(input.customHeight);
    if (w === null) {
      errors.customWidth = isSn
        ? 'Isa hupamhi huri pamusoro pezero.'
        : 'Enter a positive width greater than 0.';
    }
    if (h === null) {
      errors.customHeight = isSn
        ? 'Isa hurefu huri pamusoro pezero.'
        : 'Enter a positive height greater than 0.';
    }
    if (input.unit !== 'cm' && input.unit !== 'inches') {
      errors.unit = isSn ? 'Sarudza cm kana inches.' : 'Select centimetres or inches.';
    }
  }

  const qty = validatePositiveInteger(input.quantity);
  if (qty === null) {
    errors.quantity = isSn
      ? 'Huwandu hunofanira kuva nhamba yakazara kubva pa1.'
      : 'Enter a whole number quantity of 1 or more.';
  }

  if (!input.service?.trim()) {
    errors.service = isSn ? 'Sarudza basa raunoda.' : 'Please select a service.';
  }

  if (!input.town?.trim()) {
    errors.town = isSn ? 'Isa guta kana nzvimbo yako.' : 'Please enter your town or city.';
  }

  if (!input.fulfilment?.trim()) {
    errors.fulfilment = isSn ? 'Sarudza nzira yekutora kana kutumirwa.' : 'Please choose collection or delivery.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatIndividualQuoteMessage(
  input: IndividualQuoteInput,
  locale: Locale = 'en',
): string {
  const itemDisplay =
    input.itemType === 'Other' && input.otherItemDetail?.trim()
      ? `Other (${input.otherItemDetail.trim()})`
      : input.itemType;

  let sizeDisplay: string = input.sizeOption;
  if (input.sizeOption === 'Custom') {
    const w = validatePositiveNumber(input.customWidth);
    const h = validatePositiveNumber(input.customHeight);
    const u = input.unit || 'cm';
    sizeDisplay = w && h ? `Custom (${w} x ${h} ${u})` : 'Custom dimensions';
  } else if (input.sizeOption === 'Need help measuring') {
    sizeDisplay = 'I need help measuring';
  }

  const locationDisplay = input.province?.trim()
    ? `${input.town.trim()}, ${input.province.trim()}`
    : input.town.trim();

  const lines = [
    locale === 'sn' ? 'Mhoro Frameworkz,' : 'Hello Frameworkz,',
    '',
    locale === 'sn'
      ? 'Ndinoda kukumbira mutengo wekufurema:'
      : 'I would like to request a quotation.',
    '',
    `Item: ${itemDisplay}`,
    `Frame size: ${sizeDisplay}`,
    `Quantity: ${input.quantity}`,
    `Service: ${input.service}`,
  ];

  if (input.frameDesign?.trim()) {
    lines.push(`Frame design preview: ${input.frameDesign.trim()}`);
  }

  if (input.preferences?.trim()) {
    lines.push(`Preferences: ${input.preferences.trim()}`);
  }

  lines.push(`Location: ${locationDisplay}`);
  lines.push(`Fulfilment: ${input.fulfilment}`);

  if (input.notes?.trim()) {
    lines.push(`Additional requirements: ${input.notes.trim()}`);
  }

  lines.push('');
  lines.push(
    locale === 'sn'
      ? 'Ndichatumira mufananidzo wechinhu changu mukati mehurukuro ino yeWhatsApp.'
      : 'I will attach my reference image in this WhatsApp conversation.',
  );
  lines.push('');
  lines.push(locale === 'sn' ? 'Ndatenda.' : 'Thank you.');

  return lines.join('\n');
}

export function validateCorporateQuote(
  input: CorporateQuoteInput,
  locale: Locale = 'en',
): ValidationResult {
  const errors: Record<string, string> = {};
  const isSn = locale === 'sn';

  if (!input.organisationName?.trim()) {
    errors.organisationName = isSn ? 'Isa zita rekambani kana sangano.' : 'Please enter the organisation name.';
  }
  if (!input.contactPerson?.trim()) {
    errors.contactPerson = isSn ? 'Isa zita remunhu wekubata.' : 'Please enter a contact person.';
  }
  if (!input.itemCategory?.trim()) {
    errors.itemCategory = isSn ? 'Isa rudzi rwezvinhu.' : 'Please enter the item category.';
  }
  if (validatePositiveInteger(input.quantity) === null) {
    errors.quantity = isSn ? 'Isa huwandu hwemafuremu (1 kana kupfuura).' : 'Enter a valid number of items (1 or more).';
  }
  if (!input.sizeDetails?.trim()) {
    errors.sizeDetails = isSn ? 'Tsanangura saizi dzinodiwa.' : 'Please describe the required sizes.';
  }
  if (!input.requiredServices || input.requiredServices.length === 0) {
    errors.requiredServices = isSn ? 'Sarudza basa rimwe chete kana kupfuura.' : 'Select at least one required service.';
  }
  if (!input.town?.trim()) {
    errors.town = isSn ? 'Isa guta kana nzvimbo.' : 'Please enter the town or location.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatCorporateQuoteMessage(
  input: CorporateQuoteInput,
  locale: Locale = 'en',
): string {
  const lines = [
    locale === 'sn' ? 'Mhoro Frameworkz,' : 'Hello Frameworkz,',
    '',
    locale === 'sn'
      ? 'Ichi chikumbiro chemutengo wemabhizinesi / mafuremu akawanda:'
      : 'I would like to request a corporate / bulk framing quotation.',
    '',
    `Organisation: ${input.organisationName.trim()}`,
    `Contact person: ${input.contactPerson.trim()}`,
    `Preferred contact: ${input.preferredContactMethod}`,
    `Item category: ${input.itemCategory.trim()}`,
    `Number of items: ${input.quantity}`,
    `Size structure: ${input.sizeSchedule} — ${input.sizeDetails.trim()}`,
    `Required services: ${input.requiredServices.join(', ')}`,
    `Location: ${input.town.trim()}`,
    `Fulfilment: ${input.fulfilment}`,
  ];

  if (input.preferredCompletionDate?.trim()) {
    lines.push(`Preferred completion date: ${input.preferredCompletionDate.trim()}`);
  }
  if (input.installationRequirements?.trim()) {
    lines.push(`Installation notes: ${input.installationRequirements.trim()}`);
  }
  if (input.notes?.trim()) {
    lines.push(`Additional notes: ${input.notes.trim()}`);
  }

  lines.push('');
  lines.push(
    locale === 'sn'
      ? 'Ndichatumira mifananidzo kana gwaro rezvinodiwa mukati meWhatsApp ino.'
      : 'I can attach specification sheets or reference photos inside this WhatsApp conversation.',
  );
  lines.push('');
  lines.push(locale === 'sn' ? 'Ndatenda.' : 'Thank you.');

  return lines.join('\n');
}

export function composeWhatsAppHandoffUrl(editedMessage: string): string {
  return buildWhatsAppUrl(editedMessage);
}
