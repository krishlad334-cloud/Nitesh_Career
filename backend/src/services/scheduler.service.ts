import cron from 'node-cron';
import { Blog } from '../models/Blog';

export const publishDueScheduledBlogs = async (): Promise<number> => {
  const now = new Date();
  const dueBlogs = await Blog.find({
    status: 'scheduled',
    scheduledAt: { $lte: now },
  }).select('_id scheduledAt');

  if (dueBlogs.length === 0) return 0;

  let publishedCount = 0;
  for (const blog of dueBlogs) {
    await Blog.updateOne(
      { _id: blog._id, status: 'scheduled' },
      {
        $set: {
          status: 'published',
          publishedAt: blog.scheduledAt || now,
        },
      }
    );
    publishedCount += 1;
  }

  return publishedCount;
};

export const startBlogScheduler = (): cron.ScheduledTask => {
  // Run immediately once on startup, then every minute
  publishDueScheduledBlogs().catch((err) =>
    console.error('Initial scheduled blog check failed:', err)
  );

  return cron.schedule('* * * * *', () => {
    publishDueScheduledBlogs().catch((err) =>
      console.error('Scheduled blog publishing job error:', err)
    );
  });
};
