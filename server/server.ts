import express from 'express';
import 'dotenv/config';
import app from './src/app.ts';
import cors from 'cors';

const server = express()
server.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
server.use(app)

const port = process.env.PORT

server.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
