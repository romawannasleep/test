import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { randomUUID } from 'crypto';
import { Resolvers, Form, Response } from './generated/graphql';

// 1. Читаємо нашу спільну схему
const typeDefs = readFileSync(
  resolve(__dirname, '../../../packages/shared-schema/schema.graphql'),
  { encoding: 'utf-8' }
);

// 2. In-memory база даних (масиви)
const formsDB: Form[] = [];
const responsesDB: Response[] = [];

// 3. Резолвери з повною типізацією від GraphQL
const resolvers: Resolvers = {
  Query: {
    forms: () => formsDB,
    form: (_, args) => formsDB.find((f) => f.id === args.id) || null,
    responses: (_, args) => responsesDB.filter((r) => r.formId === args.formId),
  },
  Mutation: {
    createForm: (_, args) => {
      const newForm: Form = {
        id: randomUUID(),
        title: args.title,
        description: args.description,
        questions: args.questions.map((q) => ({
          id: randomUUID(),
          type: q.type,
          title: q.title,
          options: q.options,
          required: q.required ?? false,
        })),
      };
      formsDB.push(newForm);
      return newForm;
    },
    submitResponse: (_, args) => {
      // Перевіряємо, чи існує така форма
      const formExists = formsDB.some((f) => f.id === args.formId);
      if (!formExists) {
        throw new Error('Form not found');
      }

      const newResponse: Response = {
        id: randomUUID(),
        formId: args.formId,
        answers: args.answers,
        createdAt: new Date().toISOString(),
      };
      responsesDB.push(newResponse);
      return newResponse;
    },
  },
};

// 4. Ініціалізація та запуск Apollo Server
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

async function startServer() {
  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
  });
  console.log(`🚀 GraphQL Server ready at: ${url}`);
}

startServer();
