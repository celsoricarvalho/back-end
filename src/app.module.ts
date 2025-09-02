// src/app.module.ts
import { Module, NestModule, MiddlewareConsumer, RequestMethod } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { LoggerMiddleware } from './logger/logger.middleware'; // Importar o middleware

@Module({
  imports: [ProductsModule], // Importamos o módulo de produtos aqui
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes({ path: '*', method: RequestMethod.ALL }); // Aplica a todas as rotas e métodos
      // Ou para rotas específicas: .forRoutes('products', '/users');
      // Ou para métodos específicos: .forRoutes({ path: 'products', method: RequestMethod.GET });
  }
}