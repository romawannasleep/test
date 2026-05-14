import { api } from './baseApi';

/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type TypedDocumentString<TResult, TVariables> = string & { __apiType?: (r: TResult, v: TVariables) => void };
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;

export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type Answer = {
  __typename?: 'Answer';
  questionId: Scalars['ID']['output'];
  value: Array<Scalars['String']['output']>;
};

export type Form = {
  __typename?: 'Form';
  description?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  questions: Array<Question>;
  title: Scalars['String']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  createForm: Form;
  submitResponse: Response;
};

export type Query = {
  __typename?: 'Query';
  form?: Maybe<Form>;
  forms: Array<Form>;
  responses: Array<Response>;
};

export type Question = {
  __typename?: 'Question';
  id: Scalars['ID']['output'];
  options?: Maybe<Array<Scalars['String']['output']>>;
  required: Scalars['Boolean']['output'];
  title: Scalars['String']['output'];
  type: QuestionType;
};

export type AnswerInput = {
  questionId: string;
  value: Array<string>;
};

export type QuestionInput = {
  options?: Array<string> | null;
  required?: boolean | null;
  title: string;
  type: QuestionType;
};

export type QuestionType =
  | 'CHECKBOX'
  | 'DATE'
  | 'MULTIPLE_CHOICE'
  | 'TEXT';

export type Response = {
  __typename?: 'Response';
  answers: Array<Answer>;
  createdAt: Scalars['String']['output'];
  formId: Scalars['ID']['output'];
  id: Scalars['ID']['output'];
};

export type GetFormsQueryVariables = Exact<{ [key: string]: never; }>;
export type GetFormsQuery = { forms: Array<{ id: string, title: string, description: string | null }> };

export type GetFormQueryVariables = Exact<{ id: string }>;
export type GetFormQuery = { form: { id: string, title: string, description: string | null, questions: Array<{ id: string, type: QuestionType, title: string, options: Array<string> | null, required: boolean }> } | null };

export type GetResponsesQueryVariables = Exact<{ formId: string }>;
export type GetResponsesQuery = { responses: Array<{ id: string, formId: string, createdAt: string, answers: Array<{ questionId: string, value: Array<string> }> }> };

export type CreateFormMutationVariables = Exact<{
  title: string;
  description?: string | null | undefined;
  questions: Array<QuestionInput>;
}>;
export type CreateFormMutation = { createForm: { id: string } };

export type SubmitResponseMutationVariables = Exact<{
  formId: string;
  answers: Array<AnswerInput>;
}>;
export type SubmitResponseMutation = { submitResponse: { id: string } };

export const GetFormsDocument = `
    query GetForms { forms { id title description } }
` as unknown as TypedDocumentString<GetFormsQuery, GetFormsQueryVariables>;

export const GetFormDocument = `
    query GetForm($id: ID!) { form(id: $id) { id title description questions { id type title options required } } }
` as unknown as TypedDocumentString<GetFormQuery, GetFormQueryVariables>;

export const GetResponsesDocument = `
    query GetResponses($formId: ID!) { responses(formId: $formId) { id formId createdAt answers { questionId value } } }
` as unknown as TypedDocumentString<GetResponsesQuery, GetResponsesQueryVariables>;

export const CreateFormDocument = `
    mutation CreateForm($title: String!, $description: String, $questions: [QuestionInput!]!) { createForm(title: $title, description: $description, questions: $questions) { id } }
` as unknown as TypedDocumentString<CreateFormMutation, CreateFormMutationVariables>;

export const SubmitResponseDocument = `
    mutation SubmitResponse($formId: ID!, $answers: [AnswerInput!]!) { submitResponse(formId: $formId, answers: $answers) { id } }
` as unknown as TypedDocumentString<SubmitResponseMutation, SubmitResponseMutationVariables>;

const injectedRtkApi = api.injectEndpoints({
  endpoints: (build) => ({
    GetForms: build.query<GetFormsQuery, GetFormsQueryVariables | void>({
      query: (variables) => ({ document: GetFormsDocument, variables })
    }),
    GetForm: build.query<GetFormQuery, GetFormQueryVariables>({
      query: (variables) => ({ document: GetFormDocument, variables })
    }),
    GetResponses: build.query<GetResponsesQuery, GetResponsesQueryVariables>({
      query: (variables) => ({ document: GetResponsesDocument, variables })
    }),
    CreateForm: build.mutation<CreateFormMutation, CreateFormMutationVariables>({
      query: (variables) => ({ document: CreateFormDocument, variables })
    }),
    SubmitResponse: build.mutation<SubmitResponseMutation, SubmitResponseMutationVariables>({
      query: (variables) => ({ document: SubmitResponseDocument, variables })
    }),
  }),
});

export { injectedRtkApi as api };
export const { useGetFormsQuery, useGetFormQuery, useGetResponsesQuery, useCreateFormMutation, useSubmitResponseMutation } = injectedRtkApi;