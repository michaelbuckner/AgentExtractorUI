import '@servicenow/sdk/global';
import { RestApi } from '@servicenow/sdk/core';
import { processDocumentationRequest } from '../../server/documentationHandler.js';

export const docGeneratorAPI = RestApi({
  $id: Now.ID['doc_generator_api'],
  name: 'AI Agent Documentation Generator API',
  service_id: 'doc_generator',
  active: true,
  routes: [
    {
      $id: Now.ID['generate_docs_route'],
      path: '/generate',
      method: 'POST',
      script: processDocumentationRequest,
      active: true,
      authentication: true,
      authorization: true
    }
  ]
});