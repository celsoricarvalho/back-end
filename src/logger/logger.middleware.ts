// src/logger.middleware.ts
import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    console.log('Requisição recebida...'); // Log antes da rota ser processada
    console.log(`Método: ${req.method}, URL: ${req.originalUrl}`);
    const start = Date.now();

    res.on('finish', () => { // Log depois da resposta ser enviada
      const end = Date.now();
      console.log(`Resposta enviada. Status: ${res.statusCode}, Tempo: ${end - start}ms`);
    });

    next(); // Chama o próximo middleware ou o handler da rota
  }
}