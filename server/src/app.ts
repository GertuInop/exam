import express from 'express';
import 'dotenv/config';
import router from './router.ts';

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

app.use('/api', router);

export default app