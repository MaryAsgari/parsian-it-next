/**
 * Verifies Atlas connectivity and Prisma write support (replica set).
 *
 * Usage (after setting DATABASE_URL in .env):
 *   yarn db:test-write
 *
 * Creates a temporary ReviewRequest, then deletes it.
 */
import { randomBytes } from 'node:crypto';
import { PrismaClient } from '@prisma/client';
import { normalizeDatabaseUrl } from '../src/lib/database-url';

normalizeDatabaseUrl();

const prisma = new PrismaClient();

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not set. Add your Atlas connection string to .env');
  }

  const token = `write-test-${randomBytes(12).toString('hex')}`;

  console.log('Connecting to MongoDB…');
  const hello = (await prisma.$runCommandRaw({ hello: 1 })) as { setName?: string | null };
  console.log(`Replica set: ${hello?.setName ?? '(none — writes may fail)'}`);

  console.log('Creating ReviewRequest…');
  const row = await prisma.reviewRequest.create({
    data: {
      token,
      projectName: '__db_write_test__',
      serviceName: 'atlas-migration-check',
      status: 'pending',
    },
  });
  console.log(`✓ Create OK (id: ${row.id})`);

  console.log('Deleting test record…');
  await prisma.reviewRequest.delete({ where: { id: row.id } });
  console.log('✓ Delete OK');

  console.log('\nAtlas write test passed — no transaction/replica-set error.');
}

main()
  .catch((err) => {
    console.error('\n✗ Write test failed:');
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
