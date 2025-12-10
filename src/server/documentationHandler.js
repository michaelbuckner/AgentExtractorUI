import { gs, GlideRecord, GlideDateTime } from '@servicenow/glide';

export function processDocumentationRequest(request, response) {
  gs.info('=== START processDocumentationRequest ===');

  try {
    // Parse request body
    let requestBody;
    try {
      requestBody = JSON.parse(request.body.dataString);
      gs.info('✓ Request body parsed successfully');
    } catch (parseError) {
      gs.error('✗ JSON parse error: ' + parseError.message);
      response.setStatus(400);
      response.setBody({
        error: {
          message: 'Invalid JSON in request body',
          details: parseError.message
        }
      });
      return;
    }

    const { type, sys_id, options } = requestBody;

    // Validate required parameters
    if (!type || !sys_id) {
      response.setStatus(400);
      response.setBody({
        error: {
          message: 'Missing required parameters: type and sys_id'
        }
      });
      return;
    }

    if (type !== 'agent' && type !== 'usecase') {
      response.setStatus(400);
      response.setBody({
        error: {
          message: 'Invalid type. Must be "agent" or "usecase"'
        }
      });
      return;
    }

    gs.info('✓ Processing ' + type + ' with sys_id: ' + sys_id);

    // Use the Script Include to generate documentation
    var docGen = new AIAgentDocumentationGenerator();
    var html;

    var generationOptions = options || {};
    generationOptions.presentationMode = true;
    generationOptions.standalone = true;

    if (type === 'agent') {
      html = docGen.documentAgent(sys_id, generationOptions);
    } else if (type === 'usecase') {
      html = docGen.documentUsecase(sys_id, generationOptions);
    }

    if (!html) {
      throw new Error('Documentation generation returned null');
    }

    gs.info('✓ Documentation generated successfully (' + html.length + ' characters)');

    response.setStatus(200);
    response.setBody({
      result: html,
      metadata: {
        type: type,
        sys_id: sys_id,
        generated_at: new Date().toISOString()
      }
    });

    gs.info('=== END processDocumentationRequest (SUCCESS) ===');

  } catch (error) {
    gs.error('=== ERROR in processDocumentationRequest ===');
    gs.error('Error message: ' + (error?.message || 'Unknown error'));
    if (error?.stack) {
      gs.error('Stack trace: ' + error.stack);
    }

    response.setStatus(500);
    response.setBody({
      error: {
        message: 'Internal server error: ' + (error?.message || 'Unknown error'),
        details: 'Check system logs for detailed error information'
      }
    });
  }
}