import { URL } from 'node:url';

export const pagePath = (value) =>
  typeof value === 'string' &&
  value.length <= 500 &&
  /^\/(?:[a-z0-9_-]+)(?:\/[a-z0-9_-]+)*\/?$/i.test(value);

export const normalizePath = (path) =>
  typeof path === 'string' ? path.toLowerCase().replace(/\/$/, '') : path;

export const breadcrumbHref = (value) =>
  typeof value === 'string' &&
  value.length <= 2048 &&
  /^\/(?!\/)/.test(value) &&
  !/[\s\\]/.test(value) &&
  [...value].every((character) => character.charCodeAt(0) >= 32 && character.charCodeAt(0) !== 127);

export const imageUrl = (value) => {
  if (typeof value !== 'string' || value.length > 2048 || /[\s"'\\<>]/.test(value)) return false;
  if (/^\/images\/(?!\/)/.test(value)) return !value.split('/').includes('..');
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password;
  } catch {
    return false;
  }
};
