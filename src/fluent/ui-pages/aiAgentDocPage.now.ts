import '@servicenow/sdk/global';
import { UiPage } from '@servicenow/sdk/core';
import page from '../../client/index.html';

export const aiAgentDocPage = UiPage({
  $id: Now.ID['ai_agent_doc_page'],
  endpoint: 'x_snc_ai_agent_doc_page.do',
  html: page,
  direct: true
});