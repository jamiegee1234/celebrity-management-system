import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

// Database connection
const connectionString = process.env.DATABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL?.replace('https://', 'postgresql://postgres:') || '';

if (!connectionString) {
  throw new Error('DATABASE_URL or NEXT_PUBLIC_SUPABASE_URL is required');
}

// Create postgres client
const client = postgres(connectionString, {
  max: 1,
  ssl: process.env.NODE_ENV === 'production',
});

// Create drizzle instance
export const db = drizzle(client, { schema });

// Export for use in other files
export { schema }; 