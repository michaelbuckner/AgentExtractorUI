export class DocumentationService {
  constructor() {
    this.scopeName = 'x_snc_ai_agent_doc';
  }

  // Fetch AI Agents
  async getAIAgents() {
    try {
      const response = await fetch('/api/now/table/sn_aia_agent?sysparm_display_value=all&sysparm_fields=sys_id,name,description&sysparm_limit=100', {
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        }
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch AI Agents');
      }
      
      const data = await response.json();
      return data.result || [];
    } catch (error) {
      console.error('Error fetching AI Agents:', error);
      throw error;
    }
  }

  // Fetch Agentic Workflows
  async getAgenticWorkflows() {
    try {
      const response = await fetch('/api/now/table/sn_aia_usecase?sysparm_display_value=all&sysparm_fields=sys_id,name,description&sysparm_limit=100', {
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        }
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch Agentic Workflows');
      }
      
      const data = await response.json();
      return data.result || [];
    } catch (error) {
      console.error('Error fetching Agentic Workflows:', error);
      throw error;
    }
  }

  // Generate documentation
  async generateDocumentation(type, sysId, options = {}) {
    try {
      const response = await fetch(`/api/${this.scopeName}/doc_generator/generate`, {
        method: 'POST',
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
        body: JSON.stringify({
          type: type,
          sys_id: sysId,
          options: {
            presentationMode: options.presentationMode || true,
            standalone: options.standalone !== false,
            ...options
          }
        })
      });

      if (!response.ok) {
        let errorMessage = 'HTTP ' + response.status + ': ' + response.statusText;
        try {
          const errorData = await response.json();
          if (errorData.error?.message) {
            errorMessage = errorData.error.message;
            if (errorData.error.details) {
              errorMessage += ' (' + errorData.error.details + ')';
            }
          }
        } catch (parseError) {
          console.error('Could not parse error response:', parseError);
          // Use the HTTP error message as fallback
        }
        throw new Error(errorMessage);
      }

      const data = await response.json();
      return data.result;
    } catch (error) {
      console.error('DocumentationService error:', error);
      throw error;
    }
  }
}