import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const count = await prisma.reviewRequest.count();
  if (count > 0) {
    console.log('Seed skipped: review requests already exist.');
    return;
  }

  const published = [
    {
      token: 'seed-usedconex-demo-token-001',
      customerName: 'صابر فروتن',
      projectName: 'UsedConex',
      serviceName: 'CRM & Web',
      avatarUrl: '/clients/forootan.png',
      avatarGender: 'male' as const,
      status: 'published' as const,
      rating: 5,
      answerQuality: 'کیفیت همکاری بسیار خوب بود.',
      answerCommunication: 'ارتباط تیم عالی و به‌موقع بود.',
      answerExpectation: 'نتیجه با انتظار ما هماهنگ بود.',
      answerRecommendation: 'قطعاً پیشنهاد می‌کنم.',
      publicComment:
        'مدیریت مشتری را طراحی و اجرا کردند و به موقع تحویل دادند. سیستم ما پیچیدگی زیادی داشت و پارسیان آی‌تی کاملاً آن را حل کرد.',
      allowPublish: true,
      isPublished: true,
      submittedAt: new Date('2024-06-01T10:00:00.000Z'),
    },
    {
      token: 'seed-taxiboard-demo-token-002',
      customerName: 'مسعود کبورانی',
      projectName: 'TaxiBoard',
      serviceName: 'Digital Signage',
      avatarUrl: '/clients/kaboorani.png',
      avatarGender: 'male' as const,
      status: 'published' as const,
      rating: 5,
      answerQuality: 'همکاری حرفه‌ای و دقیق.',
      answerCommunication: 'پاسخگویی سریع و شفاف.',
      answerExpectation: 'تحویل مطابق توافق.',
      answerRecommendation: 'بله، پیشنهاد می‌کنم.',
      publicComment:
        'گروه پارسیان آی‌تی با مدیریت خانم مریم عسکری برای من نمادی از اطمینان خاطر است. نتیجه پروژه دقیقاً همان چیزی بود که می‌خواستم.',
      allowPublish: true,
      isPublished: true,
      submittedAt: new Date('2024-05-15T10:00:00.000Z'),
    },
    {
      token: 'seed-hel3y-demo-token-003',
      customerName: 'امیرحسین قربانی',
      projectName: 'Hel3y',
      serviceName: 'Health Platform',
      avatarUrl: '/clients/ghorbani.png',
      avatarGender: 'male' as const,
      status: 'published' as const,
      rating: 5,
      answerQuality: 'تیم متعهد و حرفه‌ای.',
      answerCommunication: 'ارتباط مؤثر در تمام مراحل.',
      answerExpectation: 'خروجی پروژه عالی بود.',
      answerRecommendation: 'حتماً پیشنهاد می‌کنم.',
      publicComment:
        'تیم پارسیان آی‌تی متعهد و با اخلاق است. با طرز فکر پیشاهنگی، کارفرما را در پیدا کردن راه‌حل یاری می‌کنند.',
      allowPublish: true,
      isPublished: true,
      submittedAt: new Date('2024-04-20T10:00:00.000Z'),
    },
  ];

  for (const item of published) {
    await prisma.reviewRequest.create({ data: item });
  }

  console.log(`Seeded ${published.length} published review requests.`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
