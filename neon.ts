import { defineConfig } from '@neon/config/v1';
import process from 'node:process';

export default defineConfig({
  auth: true,
  buckets: {
    cmsmedia: { access: 'public_read' },
  },
  functions: {
    cmsapi: {
      name: 'TLG Security CMS API',
      source: 'functions/cms-api.ts',
      env: {
        CMS_ADMIN_EMAIL: { value: process.env.CMS_ADMIN_EMAIL, required: true },
        CMS_ALLOWED_ORIGINS: {
          value:
            process.env.CMS_ALLOWED_ORIGINS ??
            'https://tlgsec.com,https://www.tlgsec.com,http://localhost:3000,http://127.0.0.1:3000',
          required: true,
        },
      },
    },
  },
});
