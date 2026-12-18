import { describe, expect, it } from 'vitest';
import {
  formatIndividualQuoteMessage,
  validateIndividualQuote,
  type IndividualQuoteInput,
} from './quoteLogic';

const quote: IndividualQuoteInput = {
  sizeOption: 'A4',
  quantity: '2',
  town: 'Harare',
  province: 'Harare',
  fulfilment: 'Nationwide delivery',
};

describe('individual quote without item and service steps', () => {
  it('validates without item type or service details', () => {
    expect(validateIndividualQuote(quote)).toEqual({ valid: true, errors: {} });
  });

  it('omits item and service from the WhatsApp draft', () => {
    const message = formatIndividualQuoteMessage(quote);

    expect(message).toContain('Frame size: A4');
    expect(message).toContain('Quantity: 2');
    expect(message).not.toContain('Item:');
    expect(message).not.toContain('Service:');
  });
});
