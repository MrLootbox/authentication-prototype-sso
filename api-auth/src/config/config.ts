import dotenv from 'dotenv';
dotenv.config()


const required = ['SSO_ENTRY_POINT', 'SSO_CALLBACKURL','SSO_ISSUER','SSO_CERT','PORT'];

for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing env var: ${key}`);
  }
}

export const PORT = process.env.PORT;

export const SSO_ENTRY_POINT =process.env.SSO_ENTRY_POINT ;
export const SSO_CALLBACKURL =process.env.SSO_CALLBACKURL;
export const SSO_ISSUER =process.env.SSO_ISSUER ;
export const SSO_CERT = process.env.SSO_CERT;
