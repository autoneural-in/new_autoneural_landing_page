import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { validateConsultationInput } from './src/utils/consultationValidation';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface StoredConsultation {
  referenceId: string;
  submittedAt: string;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  requiredService: string;
  projectDetails: string;
}

const recentConsultations: StoredConsultation[] = [];

async function createServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'autoneural-web' });
  });

  app.post('/api/consultation', async (req, res) => {
    const validation = validateConsultationInput(req.body ?? {});
    if (!validation.valid) {
      res.status(400).json({
        ok: false,
        message: 'Please correct the highlighted fields before submitting.',
        errors: validation.errors,
      });
      return;
    }

    const referenceId = `AN-${Date.now().toString(36).toUpperCase()}-${Math.random()
      .toString(36)
      .slice(2, 6)
      .toUpperCase()}`;
    const submittedAt = new Date().toISOString();

    const record: StoredConsultation = {
      referenceId,
      submittedAt,
      ...validation.data,
    };

    recentConsultations.unshift(record);
    if (recentConsultations.length > 100) {
      recentConsultations.pop();
    }

    const webhookUrl = process.env.CONSULTATION_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      try {
        const webhookRes = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record),
        });
        if (!webhookRes.ok) {
          res.status(502).json({
            ok: false,
            message: 'Unable to forward enquiry to the configured endpoint right now. Please try WhatsApp or email.',
          });
          return;
        }
      } catch {
        res.status(502).json({
          ok: false,
          message: 'Configured consultation endpoint could not be reached. Please try WhatsApp or email.',
        });
        return;
      }
    }

    res.status(201).json({
      ok: true,
      referenceId,
      submittedAt,
      message: 'Your consultation request has been received by AutoNeural Solutions.',
    });
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`AutoNeural web server listening on http://0.0.0.0:${port}`);
  });
}

createServer();
