import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { verifyAdminSession } from '@/lib/auth/admin';
import { checkDatabase, DB_UNAVAILABLE_MESSAGE } from '@/lib/db-health';
import { listReviewRequests } from '@/lib/review-requests';
import type { ReviewFilter } from '@/types/review-request';
import ReviewsAdminPanel from '@/components/admin/ReviewsAdminPanel';
import { adminLogoutAction } from '@/actions/admin-auth';

export const metadata: Metadata = {
  title: 'مدیریت نظرسنجی | پارسیان آی‌تی',
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

interface Props {
  searchParams: Promise<{ filter?: string; selected?: string }>;
}

function parseFilter(value?: string): ReviewFilter {
  const allowed: ReviewFilter[] = [
    'all',
    'pending',
    'submitted',
    'high_rating',
    'low_rating',
    'published',
  ];
  return allowed.includes(value as ReviewFilter) ? (value as ReviewFilter) : 'all';
}

export default async function AdminReviewsPage({ searchParams }: Props) {
  const authed = await verifyAdminSession();
  if (!authed) redirect('/admin/login/');

  const params = await searchParams;
  const filter = parseFilter(params.filter);
  const initialSelectedId = params.selected ?? null;
  const db = await checkDatabase();
  const dbReady = db.ready;
  const rows = dbReady ? await listReviewRequests(filter) : [];

  return (
    <main className="admin-page">
      <form action={adminLogoutAction}>
        <button type="submit" className="admin-page__logout">خروج</button>
      </form>
      {!dbReady ? (
        <div className="admin-reviews__db-warning" role="alert">
          <p>{DB_UNAVAILABLE_MESSAGE}</p>
          {db.error ? (
            <pre className="admin-reviews__db-cmd" style={{ marginTop: '0.75rem' }}>
              {db.error}
            </pre>
          ) : null}
          <pre className="admin-reviews__db-cmd">{`# cPanel — Name: DATABASE_URL  |  Value (فقط این):
mongodb://USER:PASSWORD@127.0.0.1:27017/parsian4_reviews?authSource=parsian4_reviews

# اگر replica set نیست (هاست اشتراکی):
# MongoDB Atlas (رایگان) → mongodb+srv://USER:PASS@cluster.mongodb.net/parsian4_reviews

# SSH (یک‌بار — schema):
cd ~/APP_ROOT
export DATABASE_URL="mongodb://..."
npx prisma@6.19.2 db push
# Stop → Start اپ Node.js در cPanel`}</pre>
        </div>
      ) : null}
      <ReviewsAdminPanel
        initialRows={rows}
        initialFilter={filter}
        initialSelectedId={initialSelectedId}
        dbReady={dbReady}
      />
    </main>
  );
}
