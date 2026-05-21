/**
 * Shared TypeScript types
 * (This is a placeholder - in real project would have actual TS types)
 */

export type User = {
  id: number;
  name: string;
  email: string;
};

export type AppConfig = {
  version: string;
  environment: 'development' | 'staging' | 'production';
};
