import express from 'express';
import { router } from './fraud.routes';

const app = express();
app.use(express.json());
app.use('/fraud', router);
app.get('/health', (_, res) => res.json({ ok: true }));
app.listen(Number(process.env.PORT ?? 3000));
