import { App } from './app';

const PORT = 3000;

const App1 = App.getInstance();
const app = App1.app;1

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
  console.log(`Swagger docs: http://localhost:${PORT}/docs`);
  console.log(`GraphQL: http://localhost:${PORT}/graphql`);
});

//ids para probar: 1b0cf480-ed6e-4557-8a2d-b0575a1f1c79 jaja
//16476819-59c6-4971-a120-8ca1c8cea100