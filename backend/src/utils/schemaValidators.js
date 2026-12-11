import validator from 'validator';

export const validEmail = (value) => typeof value === 'string' && validator.isEmail(value);

export const httpUrl = (value) =>
  typeof value === 'string' &&
  validator.isURL(value, {
    protocols: ['http', 'https'],
    require_protocol: true,
    disallow_auth: true,
  });

export const optionalHttpUrl = (value) =>
  value === undefined || value === null || value === '' || httpUrl(value);
