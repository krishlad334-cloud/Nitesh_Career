import app from './app';
import { connectDatabase } from './config/db';
import { env } from './config/env';
import { startBlogScheduler } from './services/scheduler.service';

const startServer = async (): Promise<void> => {
  await connectDatabase();
  const schedulerTask = startBlogScheduler();

  const server = app.listen(env.PORT, () => {
    console.log(`🚀 Server running on port ${env.PORT} (${env.NODE_ENV})`);
  });

  const gracefulShutdown = (signal: string) => {
    console.log(`Received ${signal}. Shutting down gracefully...`);
    schedulerTask.stop();
    server.close(() => {
      process.exit(0);
    });
  };

  process.on('SIGINT', () => gracefulShutdown('SIGINT'));
  process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
};

startServer().catch((error) => {
  console.error('Fatal server startup error:', error);
  process.exit(1);
});
