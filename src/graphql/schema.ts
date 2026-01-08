import { GraphQLObjectType, GraphQLString, GraphQLSchema } from 'graphql';
import { resolvers } from './resolvers';

const UserType = new GraphQLObjectType({
  name: 'User',
  fields: {
    id: { type: GraphQLString },
    nombre: { type: GraphQLString },
  },
});

const RootQueryType = new GraphQLObjectType({
  name: 'Query',
  fields: {
    user: {
      type: UserType,
      args: {
        id: { type: GraphQLString },
      },
      resolve: resolvers.user,
    },
  },
});

export const schema = new GraphQLSchema({
  query: RootQueryType,
});