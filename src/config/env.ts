export const env = {
  baseURL: process.env.BASE_URL ?? 'https://www.saucedemo.com',
  users: {
    standard: {
      username: process.env.SAUCE_USERNAME ?? 'standard_user',
      password: process.env.SAUCE_PASSWORD ?? 'secret_sauce',
    },
    invalid: {
      username: 'invalid_user',
      password: 'invalid_password',
    },
  },
} as const;

