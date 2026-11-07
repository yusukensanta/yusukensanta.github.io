import { loadAll } from 'js-yaml';

/**
 * Parse the contents of a repository's `.github/portfolio.yml`.
 *
 * An empty or comment-only document yields an empty config (js-yaml v5's
 * `load` throws on those, so `loadAll` is used to keep the v4 behaviour).
 * Malformed YAML and multi-document input throw.
 */
export function parsePortfolioConfig(content) {
  const docs = loadAll(content);
  if (docs.length > 1) {
    throw new Error('portfolio.yml must contain a single YAML document');
  }
  return docs[0] ?? {};
}
