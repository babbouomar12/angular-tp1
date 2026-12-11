import { FormControl } from '@angular/forms';
import { blacklistEmailValidator } from './blacklist-email.validator';

describe('Blacklist des emails', () => {
  const validate = blacklistEmailValidator(['spam@test.com']);

  it('normalise les espaces et la casse', () => {
    expect(validate(new FormControl('  SPAM@Test.com  '))).toEqual({
      blacklisted: { value: 'spam@test.com' },
    });
  });

  it('laisse les autres validations traiter une valeur vide', () => {
    expect(validate(new FormControl(null))).toBeNull();
    expect(validate(new FormControl('etudiant@example.com'))).toBeNull();
  });
});
