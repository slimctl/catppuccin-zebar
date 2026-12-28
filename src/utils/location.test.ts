import { describe, expect, it } from 'vitest';
import { parseCity, searchUrl, toResults } from './location';

const ghent = { name: 'Ghent', latitude: 51.05, longitude: 3.72 };

describe('parseCity', () => {
  it('reads a saved city', () => {
    expect(parseCity(JSON.stringify(ghent))).toEqual(ghent);
  });

  it('means automatic when nothing or nonsense is saved', () => {
    expect(parseCity(null)).toBeNull();
    expect(parseCity('null')).toBeNull();
    expect(parseCity('Ghent')).toBeNull();
    expect(parseCity('{"name":"Ghent"}')).toBeNull();
  });
});

describe('searchUrl', () => {
  it('escapes what the user typed', () => {
    expect(searchUrl('a&b c')).toContain('name=a%26b+c&count=5');
  });
});

describe('toResults', () => {
  it('labels each place with its region and country', () => {
    const response = { results: [{ ...ghent, admin1: 'Flanders', country: 'Belgium' }] };

    expect(toResults(response)).toEqual([{ city: ghent, label: 'Ghent, Flanders, Belgium' }]);
  });

  it('is empty when nothing is found', () => {
    expect(toResults({})).toEqual([]);
  });
});
