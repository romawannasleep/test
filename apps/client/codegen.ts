import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: '../../packages/shared-schema/schema.graphql',
  documents: 'src/graphql/operations.graphql',
  generates: {
    'src/store/generatedApi.ts': {
      plugins: [
        // Цей плагін інжектить відсутній тип прямо у згенерований файл
        {
          add: {
            content: "export type TypedDocumentString<TResult, TVariables> = string & { __apiType?: (r: TResult, v: TVariables) => void };"
          }
        },
        'typescript',
        'typescript-operations',
        'typescript-rtk-query'
      ],
      config: {
        importBaseApiFrom: './baseApi',
        importBaseApiAlternateName: 'api',
        exportHooks: true,
        enumsAsTypes: true, // Вирішує проблему з enum
      },
    },
  },
};

export default config;