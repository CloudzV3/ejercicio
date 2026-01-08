import express, { Application, Request, Response, NextFunction } from 'express';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './swagger/swagger.config';
import { userRoutes } from './routes/usuario.routes';
import { createHandler } from 'graphql-http/lib/use/express';
import { schema } from './graphql/schema';

export class App {
  private static instance: App;
  private readonly _app: Application;

  private constructor() {
    this._app = express();
    this.configureMiddlewares();
    this.configureRoutes();
  }

  public static getInstance(): App {
    if (!App.instance) {
      App.instance = new App();
    }
    return App.instance;
  }

  public get app(): Application {
    return this._app;
  }

  private configureMiddlewares(): void {
    this._app.use((req: Request, res: Response, next: NextFunction) => {
      const host = req.get('host') || '';
      
      if (host.includes('example.com') || host.includes('localhost')) {
        next();
      } else {
        res.status(403).json({ 
          error: 'Forbidden', 
          message: 'Acceso permitido solo por example.com o localhost en dev jaja' 
        });
      }
    });

    this._app.use(express.json());
    this._app.use(express.urlencoded({ extended: true }));
  }

  private configureRoutes(): void {
    this._app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
    this._app.use('/api', userRoutes);
    this._app.use('/graphql', createHandler({ schema }));
  }
}