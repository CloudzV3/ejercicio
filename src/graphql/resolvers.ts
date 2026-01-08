import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

interface UserArgs {
  id: string;
}

export const resolvers = {
  user: async (_parent: any, args: UserArgs) => {
    try {
      const user = await prisma.usuario.findUnique({
        where: { id: args.id },
      });
      return user;
    } catch (error) {
      throw new Error('Error al obtener usuario');
    }
  },
};