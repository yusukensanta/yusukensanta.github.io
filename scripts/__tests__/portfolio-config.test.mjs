import { describe, it, expect } from 'vitest';
import { parsePortfolioConfig } from '../portfolio-config.mjs';

describe('parsePortfolioConfig', () => {
  it('parses an opt-in config with a tech stack', () => {
    const yml = '# comment\nenabled: true\n\ntech_stack:\n  - Rust\n  - egui\n';
    expect(parsePortfolioConfig(yml)).toEqual({ enabled: true, tech_stack: ['Rust', 'egui'] });
  });

  it('keeps enabled: false so the caller can skip the repo', () => {
    expect(parsePortfolioConfig('enabled: false\n').enabled).toBe(false);
  });

  it('returns an empty object for an empty document', () => {
    expect(parsePortfolioConfig('')).toEqual({});
  });

  it('returns an empty object for a comment-only document', () => {
    expect(parsePortfolioConfig('# nothing here\n')).toEqual({});
  });

  it('returns an empty object when the document is an explicit null', () => {
    expect(parsePortfolioConfig('~\n')).toEqual({});
  });

  it('throws on multiple YAML documents', () => {
    expect(() => parsePortfolioConfig('enabled: true\n---\nenabled: false\n')).toThrow(/single/);
  });

  it('throws on malformed YAML', () => {
    expect(() => parsePortfolioConfig('enabled: [unclosed')).toThrow();
  });
});
