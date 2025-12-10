import '@servicenow/sdk/global';
import { ScriptInclude } from '@servicenow/sdk/core';

// Complete AIAgentDocumentationGenerator implementation - 3483 lines
export const aiAgentDocumentationGenerator = ScriptInclude({
  $id: Now.ID['ai_agent_doc_generator'],
  name: 'AIAgentDocumentationGenerator',
  api_name: 'x_snc_ai_agent_doc.AIAgentDocumentationGenerator',
  script: `var AIAgentDocumentationGenerator = Class.create();
AIAgentDocumentationGenerator.prototype = {
    initialize: function() {
        this.exporter = new AIAgentExporter();
    },

    /**
     * Generate HTML documentation for an agentic workflow (usecase)
     * @param {String} usecaseSysId - sys_id of the usecase to document
     * @param {Object} options - Documentation options
     *   - includeTeam: boolean - Include team details
     *   - includeToolScripts: boolean - Include full tool scripts
     *   - includeExecutionConfig: boolean - Include execution configuration
     *   - standalone: boolean - Generate standalone HTML (default: true)
     *   - presentationMode: boolean - Generate visual presentation format (default: false)
     *   - marketingMode: boolean - Generate marketing-focused format (default: false)
     *   - dataMode: boolean - Generate structured JSON data format (default: false)
     * @returns {String} HTML documentation or JSON string if dataMode is true
     */
    documentUsecase: function(usecaseSysId, options) {
        options = options || {};
        options.includeTeam = options.includeTeam !== false;
        options.includeToolScripts = options.includeToolScripts || false;
        options.includeExecutionConfig = options.includeExecutionConfig !== false;
        options.standalone = options.standalone !== false;
        options.presentationMode = options.presentationMode || false;
        options.marketingMode = options.marketingMode || false;
        options.dataMode = options.dataMode || false;

        gs.info('AIAgentDocumentationGenerator: Generating documentation for usecase ' + usecaseSysId);

        // Export the usecase to get all data
        var exportPackage = this.exporter.exportUsecase(usecaseSysId, {
            excludeSystemFields: true
        });

        if (!exportPackage) {
            gs.error('Failed to export usecase: ' + usecaseSysId);
            return null;
        }

        // Generate output - choose format based on mode
        var output;
        if (options.dataMode) {
            output = this._generateUsecaseDataJSON(exportPackage, options);
        } else if (options.marketingMode) {
            output = this._generateUsecaseMarketingHTML(exportPackage, options);
        } else if (options.presentationMode) {
            output = this._generateUsecasePresentationHTML(exportPackage, options);
        } else {
            output = this._generateUsecaseHTML(exportPackage, options);
        }

        gs.info('AIAgentDocumentationGenerator: Documentation generated');
        return output;
    },

    /**
     * Generate HTML documentation for an AI Agent
     * @param {String} agentSysId - sys_id of the agent to document
     * @param {Object} options - Documentation options
     *   - presentationMode: boolean - Generate visual presentation format (default: false)
     *   - marketingMode: boolean - Generate marketing-focused format (default: false)
     *   - dataMode: boolean - Generate structured JSON data format (default: false)
     * @returns {String} HTML documentation or JSON string if dataMode is true
     */
    documentAgent: function(agentSysId, options) {
        options = options || {};
        options.includeTeam = options.includeTeam || false;
        options.includeToolScripts = options.includeToolScripts || false;
        options.includeExecutionConfig = options.includeExecutionConfig !== false;
        options.standalone = options.standalone !== false;
        options.presentationMode = options.presentationMode || false;
        options.marketingMode = options.marketingMode || false;
        options.dataMode = options.dataMode || false;

        gs.info('AIAgentDocumentationGenerator: Generating documentation for agent ' + agentSysId);

        // Export the agent to get all data
        var exportPackage = this.exporter.exportAgent(agentSysId, {
            includeTeam: options.includeTeam,
            excludeSystemFields: true
        });

        if (!exportPackage) {
            gs.error('Failed to export agent: ' + agentSysId);
            return null;
        }

        // Generate output - choose format based on mode
        var output;
        if (options.dataMode) {
            output = this._generateAgentDataJSON(exportPackage, options);
        } else if (options.marketingMode) {
            output = this._generateAgentMarketingHTML(exportPackage, options);
        } else if (options.presentationMode) {
            output = this._generateAgentPresentationHTML(exportPackage, options);
        } else {
            output = this._generateAgentHTML(exportPackage, options);
        }

        gs.info('AIAgentDocumentationGenerator: Documentation generated');
        return output;
    },

    /**
     * Generate documentation from an existing export package
     * @param {Object} exportPackage - Export package from AIAgentExporter
     * @param {Object} options - Documentation options
     * @returns {String} HTML documentation
     */
    documentFromExport: function(exportPackage, options) {
        options = options || {};
        options.standalone = options.standalone !== false;

        if (exportPackage.export_metadata.export_type === 'usecase') {
            return this._generateUsecaseHTML(exportPackage, options);
        } else if (exportPackage.export_metadata.export_type === 'agent') {
            return this._generateAgentHTML(exportPackage, options);
        } else {
            gs.error('Unknown export type: ' + exportPackage.export_metadata.export_type);
            return null;
        }
    },

    /**
     * Generate HTML for a usecase
     */
    _generateUsecaseHTML: function(exportPackage, options) {
        var html = [];

        if (options.standalone) {
            html.push(this._getHTMLHeader('Agentic Workflow Documentation'));
        }

        html.push('<div class="documentation-container">');

        // Title and metadata
        html.push(this._generateTitleSection(exportPackage));

        // Table of Contents
        html.push(this._generateTableOfContents(exportPackage, 'usecase'));

        // Overview Section
        html.push(this._generateUsecaseOverview(exportPackage));

        // Strategy Section
        if (exportPackage.strategies.length > 0) {
            html.push(this._generateStrategySection(exportPackage.strategies[0]));
        }

        // Team Section
        if (exportPackage.teams.length > 0 && options.includeTeam) {
            html.push(this._generateTeamSection(exportPackage));
        }

        // Agents Section
        if (exportPackage.agents.length > 0) {
            html.push(this._generateAgentsSection(exportPackage, options));
        }

        // Tools Section
        if (exportPackage.tools.length > 0) {
            html.push(this._generateToolsSection(exportPackage, options));
        }

        // Trigger Configurations Section
        if (exportPackage.trigger_configurations.length > 0) {
            html.push(this._generateTriggersSection(exportPackage));
        }

        // Properties Section
        if (exportPackage.properties.length > 0) {
            html.push(this._generatePropertiesSection(exportPackage));
        }

        html.push('</div>'); // documentation-container

        if (options.standalone) {
            html.push(this._getHTMLFooter());
        }

        return html.join('\\n');
    },

    /**
     * Generate HTML for an agent
     */
    _generateAgentHTML: function(exportPackage, options) {
        var html = [];

        if (options.standalone) {
            html.push(this._getHTMLHeader('AI Agent Documentation'));
        }

        html.push('<div class="documentation-container">');

        // Title and metadata
        html.push(this._generateTitleSection(exportPackage));

        // Table of Contents
        html.push(this._generateTableOfContents(exportPackage, 'agent'));

        // Agent Details
        html.push(this._generateAgentsSection(exportPackage, options));

        // Tools Section
        if (exportPackage.tools.length > 0) {
            html.push(this._generateToolsSection(exportPackage, options));
        }

        // Strategy Section
        if (exportPackage.strategies.length > 0) {
            html.push(this._generateStrategySection(exportPackage.strategies[0]));
        }

        // Team Section
        if (exportPackage.teams.length > 0 && options.includeTeam) {
            html.push(this._generateTeamSection(exportPackage));
        }

        // Properties Section
        if (exportPackage.properties.length > 0) {
            html.push(this._generatePropertiesSection(exportPackage));
        }

        html.push('</div>'); // documentation-container

        if (options.standalone) {
            html.push(this._getHTMLFooter());
        }

        return html.join('\\n');
    },

    /**
     * Generate visual presentation HTML for a usecase (presales-ready format)
     */
    _generateUsecasePresentationHTML: function(exportPackage, options) {
        var html = [];

        if (options.standalone) {
            html.push(this._getPresentationHTMLHeader('AI Agent Orchestrator'));
        }

        html.push('<div class="presentation-container">');

        // Workflow Hero Card
        html.push(this._generateWorkflowHeroCard(exportPackage));

        // Agent Team Section
        html.push('<div class="agent-team-section">');
        html.push('    <h2 class="team-header">AGENT TEAM</h2>');
        html.push('    <div class="agents-flow">');

        for (var i = 0; i < exportPackage.agents.length; i++) {
            var agent = exportPackage.agents[i];
            html.push(this._generatePresentationAgentCard(agent, exportPackage, i));
        }

        html.push('    </div>'); // agents-flow
        html.push('</div>'); // agent-team-section

        html.push('</div>'); // presentation-container

        if (options.standalone) {
            html.push(this._getPresentationHTMLFooter());
        }

        return html.join('\\n');
    },

    /**
     * Generate visual presentation HTML for an agent
     */
    _generateAgentPresentationHTML: function(exportPackage, options) {
        var html = [];

        if (options.standalone) {
            html.push(this._getPresentationHTMLHeader('AI Agent'));
        }

        html.push('<div class="presentation-container">');

        // Single Agent Card (expanded by default)
        var agent = exportPackage.agents[0];
        html.push(this._generatePresentationAgentCard(agent, exportPackage, 0, true));

        html.push('</div>'); // presentation-container

        if (options.standalone) {
            html.push(this._getPresentationHTMLFooter());
        }

        return html.join('\\n');
    },

    /**
     * Generate structured JSON data for a usecase
     * @param {Object} exportPackage - Export package from AIAgentExporter
     * @param {Object} options - Generation options
     * @returns {String} JSON string
     */
    _generateUsecaseDataJSON: function(exportPackage, options) {
        var usecase = exportPackage.usecases[0];

        var data = {
            type: 'usecase',
            sys_id: usecase.sys_id,
            name: usecase.name,
            description: usecase.description || '',
            agents: []
        };

        // Process each agent with its tools
        for (var i = 0; i < exportPackage.agents.length; i++) {
            var agent = exportPackage.agents[i];
            var agentData = this._processAgentWithTools(agent, exportPackage, options);
            data.agents.push(agentData);
        }

        // Include team information if requested
        if (options.includeTeam && exportPackage.teams && exportPackage.teams.length > 0) {
            data.team = {
                sys_id: exportPackage.teams[0].sys_id,
                name: exportPackage.teams[0].name,
                description: exportPackage.teams[0].description || ''
            };
        }

        // Include export metadata
        data.export_metadata = {
            exported_at: exportPackage.export_metadata.exported_at,
            exported_by: exportPackage.export_metadata.exported_by
        };

        return JSON.stringify(data, null, 2);
    },

    /**
     * Generate structured JSON data for a single agent
     * @param {Object} exportPackage - Export package from AIAgentExporter
     * @param {Object} options - Generation options
     * @returns {String} JSON string
     */
    _generateAgentDataJSON: function(exportPackage, options) {
        var agent = exportPackage.agents[0];
        var data = this._processAgentWithTools(agent, exportPackage, options);

        // Add type identifier
        data.type = 'agent';

        // Include export metadata
        data.export_metadata = {
            exported_at: exportPackage.export_metadata.exported_at,
            exported_by: exportPackage.export_metadata.exported_by
        };

        return JSON.stringify(data, null, 2);
    },

    /**
     * Generate marketing HTML for a usecase (presales/marketing format)
     */
    _generateUsecaseMarketingHTML: function(exportPackage, options) {
        var html = [];

        if (options.standalone) {
            html.push(this._getMarketingHTMLHeader('AI Agent Orchestrator'));
        }

        html.push('<div class="marketing-container">');

        var usecase = exportPackage.usecases[0];

        // Hero Section with Gradient Bar
        html.push('<div class="gradient-bar"></div>');
        html.push('<section class="hero-section">');
        html.push('    <div class="container">');
        html.push('        <h1 class="hero-title">' + this._escapeHTML(usecase.name) + '</h1>');
        if (usecase.description) {
            html.push('        <p class="hero-description">' + this._escapeHTML(usecase.description) + '</p>');
        }
        html.push('        <div class="hero-stats">');
        html.push('            <div class="stat-item">');
        html.push('                <div class="stat-number">' + exportPackage.agents.length + '</div>');
        html.push('                <div class="stat-label">AI Agents</div>');
        html.push('            </div>');
        html.push('            <div class="stat-item">');
        html.push('                <div class="stat-number">' + exportPackage.tools.length + '</div>');
        html.push('                <div class="stat-label">Tools</div>');
        html.push('            </div>');
        html.push('        </div>');
        html.push('    </div>');
        html.push('</section>');

        // Agent Showcase Section
        html.push('<section class="agents-showcase">');
        html.push('    <div class="container">');
        html.push('        <h2 class="section-title">Meet Your AI Team</h2>');
        html.push('        <div class="agents-grid">');

        for (var i = 0; i < exportPackage.agents.length; i++) {
            var agent = exportPackage.agents[i];
            html.push(this._generateMarketingAgentCard(agent, exportPackage, i));
        }

        html.push('        </div>'); // agents-grid
        html.push('    </div>'); // container
        html.push('</section>'); // agents-showcase

        html.push('</div>'); // marketing-container

        if (options.standalone) {
            html.push(this._getMarketingHTMLFooter());
        }

        return html.join('\\n');
    },

    /**
     * Generate marketing HTML for an agent
     */
    _generateAgentMarketingHTML: function(exportPackage, options) {
        var html = [];

        if (options.standalone) {
            html.push(this._getMarketingHTMLHeader('AI Agent'));
        }

        html.push('<div class="marketing-container">');

        var agent = exportPackage.agents[0];

        // Hero Section with Gradient Bar
        html.push('<div class="gradient-bar"></div>');
        html.push('<section class="hero-section">');
        html.push('    <div class="container">');
        html.push('        <h1 class="hero-title">' + this._escapeHTML(agent.name) + '</h1>');
        if (agent.description) {
            html.push('        <p class="hero-description">' + this._escapeHTML(agent.description) + '</p>');
        }
        if (agent.role) {
            html.push('        <div class="agent-role-badge">' + this._escapeHTML(agent.role) + '</div>');
        }
        html.push('    </div>');
        html.push('</section>');

        // Agent Details Section
        html.push('<section class="agent-details-section">');
        html.push('    <div class="container">');
        html.push(this._generateMarketingAgentCard(agent, exportPackage, 0, true));
        html.push('    </div>');
        html.push('</section>');

        html.push('</div>'); // marketing-container

        if (options.standalone) {
            html.push(this._getMarketingHTMLFooter());
        }

        return html.join('\\n');
    },

    /**
     * Generate marketing-style agent card
     */
    _generateMarketingAgentCard: function(agent, exportPackage, index, expanded) {
        var html = [];
        var colors = ['#82D35E', '#29B6A6', '#4a90e2', '#e85d75', '#f5a623'];
        var color = colors[index % colors.length];

        html.push('<div class="marketing-agent-card">');

        // Agent Header
        html.push('    <div class="agent-header">');
        html.push('        <div class="agent-icon-large" style="background: linear-gradient(135deg, ' + color + ' 0%, ' + color + 'cc 100%);">');
        html.push('            <svg width="40" height="40" viewBox="0 0 50 50">');
        html.push('                <path d="M25 10 L30 20 L40 20 L32.5 27.5 L35 37.5 L25 30 L15 37.5 L17.5 27.5 L10 20 L20 20 Z" fill="white"/>');
        html.push('            </svg>');
        html.push('        </div>');
        html.push('        <div>');
        html.push('            <h3 class="agent-name-large">' + this._escapeHTML(agent.name) + '</h3>');
        if (agent.role) {
            html.push('            <div class="agent-role-pill">' + this._escapeHTML(agent.role) + '</div>');
        }
        html.push('        </div>');
        html.push('    </div>');

        // Agent Description
        if (agent.description) {
            html.push('    <p class="agent-description-marketing">' + this._escapeHTML(agent.description) + '</p>');
        }

        // Capabilities Section
        var agentTools = this._getAgentTools(agent.sys_id, exportPackage);
        if (agentTools.length > 0) {
            html.push('    <div class="capabilities-section">');
            html.push('        <h4 class="capabilities-title">Capabilities</h4>');
            html.push('        <div class="tools-list-marketing">');

            for (var i = 0; i < agentTools.length; i++) {
                var toolMapping = agentTools[i];
                var tool = this._findToolBySysId(toolMapping.tool.sys_id, exportPackage);

                if (tool) {
                    html.push('            <div class="tool-item-marketing">');
                    html.push('                <div class="tool-icon">✓</div>');
                    html.push('                <div class="tool-info">');
                    html.push('                    <div class="tool-name-marketing">' + this._escapeHTML(tool.name) + '</div>');
                    if (tool.description) {
                        html.push('                    <div class="tool-description-marketing">' + this._escapeHTML(tool.description) + '</div>');
                    }
                    html.push('                </div>');
                    html.push('            </div>');
                }
            }

            html.push('        </div>'); // tools-list-marketing
            html.push('    </div>'); // capabilities-section
        }

        html.push('</div>'); // marketing-agent-card

        return html.join('\\n');
    },

    /**
     * Generate workflow hero card (expandable)
     */
    _generateWorkflowHeroCard: function(exportPackage) {
        var usecase = exportPackage.usecases[0];
        var html = [];

        html.push('<div class="workflow-hero expandable">');

        // Workflow Header (always visible)
        html.push('    <div class="workflow-header" onclick="toggleWorkflowCard()">');
        html.push('        <div class="workflow-icon">');
        html.push('            <svg width="60" height="60" viewBox="0 0 60 60">');
        html.push('                <circle cx="30" cy="30" r="28" fill="#81b441" opacity="0.2"/>');
        html.push('                <path d="M25 20 L35 20 L40 30 L35 40 L25 40 L20 30 Z" fill="#81b441"/>');
        html.push('            </svg>');
        html.push('        </div>');
        html.push('        <div class="workflow-content">');
        html.push('            <h1 class="workflow-title">' + this._escapeHTML(usecase.name) + '</h1>');
        if (usecase.description) {
            html.push('            <p class="workflow-description">' + this._escapeHTML(usecase.description) + '</p>');
        }
        html.push('        </div>');
        html.push('        <div class="workflow-expand-icon">▼</div>');
        html.push('    </div>');

        // Workflow Details (expandable)
        html.push('    <div class="workflow-details collapsed">');

        // Workflow Description Section
        if (usecase.description) {
            html.push('        <div class="workflow-section">');
            html.push('            <h4 class="workflow-section-label">WORKFLOW OVERVIEW</h4>');
            html.push('            <p class="workflow-section-text">' + this._escapeHTML(usecase.description) + '</p>');
            html.push('        </div>');
        }

        // Base Plan / Workflow Steps (expandable)
        if (usecase.base_plan) {
            html.push('        <div class="workflow-detail-section">');
            html.push('            <div class="workflow-detail-header" onclick="toggleWorkflowDetail(\\'base-plan\\')">');
            html.push('                <span class="workflow-detail-label">Workflow Steps / Base Plan</span>');
            html.push('                <span class="workflow-detail-toggle">+</span>');
            html.push('            </div>');
            html.push('            <div id="base-plan" class="workflow-detail-content collapsed">');
            html.push('                <div class="workflow-detail-box">' + this._escapeHTML(usecase.base_plan) + '</div>');
            html.push('            </div>');
            html.push('        </div>');
        }

        // Trigger Configurations (expandable)
        if (exportPackage.trigger_configurations && exportPackage.trigger_configurations.length > 0) {
            html.push('        <div class="workflow-detail-section">');
            html.push('            <div class="workflow-detail-header" onclick="toggleWorkflowDetail(\\'triggers\\')">');
            html.push('                <span class="workflow-detail-label">Trigger Configurations (' + exportPackage.trigger_configurations.length + ')</span>');
            html.push('                <span class="workflow-detail-toggle">+</span>');
            html.push('            </div>');
            html.push('            <div id="triggers" class="workflow-detail-content collapsed">');

            for (var i = 0; i < exportPackage.trigger_configurations.length; i++) {
                var trigger = exportPackage.trigger_configurations[i];
                html.push('                <div class="trigger-item">');
                html.push('                    <div class="trigger-name">' + this._escapeHTML(trigger.name || 'Trigger ' + (i + 1)) + '</div>');

                if (trigger.trigger_type) {
                    var triggerType = typeof trigger.trigger_type === 'string' ? trigger.trigger_type :
                                     (trigger.trigger_type.display_value || trigger.trigger_type.sys_id || '');
                    html.push('                    <div class="trigger-field"><strong>Type:</strong> ' + this._escapeHTML(triggerType) + '</div>');
                }

                if (trigger.conditions) {
                    html.push('                    <div class="trigger-field"><strong>Conditions:</strong> ' + this._escapeHTML(trigger.conditions) + '</div>');
                }

                if (trigger.active !== undefined) {
                    var activeStatus = (trigger.active === 'true' || trigger.active === true) ? 'Active' : 'Inactive';
                    html.push('                    <div class="trigger-field"><strong>Status:</strong> ' + activeStatus + '</div>');
                }

                html.push('                </div>');
            }

            html.push('            </div>');
            html.push('        </div>');
        }

        // Additional Workflow Metadata
        var hasMetadata = usecase.execution_mode || usecase.strategy;
        if (hasMetadata) {
            html.push('        <div class="workflow-section">');
            html.push('            <h4 class="workflow-section-label">CONFIGURATION</h4>');

            if (usecase.execution_mode) {
                html.push('            <p class="workflow-metadata"><strong>Execution Mode:</strong> ' + this._escapeHTML(usecase.execution_mode) + '</p>');
            }

            if (usecase.strategy) {
                var strategyName = typeof usecase.strategy === 'string' ? usecase.strategy :
                                  (usecase.strategy.display_value || usecase.strategy.sys_id || '');
                html.push('            <p class="workflow-metadata"><strong>Strategy:</strong> ' + this._escapeHTML(strategyName) + '</p>');
            }

            html.push('        </div>');
        }

        html.push('    </div>'); // workflow-details
        html.push('</div>'); // workflow-hero

        return html.join('\\n');
    },

    /**
     * Generate presentation-style agent card with expand/collapse
     */
    _generatePresentationAgentCard: function(agent, exportPackage, index, expandedByDefault) {
        var html = [];
        var colors = ['#81b441', '#4a90e2', '#e85d75', '#f5a623', '#9013fe'];
        var color = colors[index % colors.length];
        var isExpanded = expandedByDefault || false;

        html.push('<div class="presentation-agent-card ' + (isExpanded ? 'expanded' : '') + '" data-agent-id="' + index + '">');

        // Agent Header (always visible)
        html.push('    <div class="agent-card-header" onclick="toggleAgentCard(' + index + ')">');
        html.push('        <div class="agent-icon" style="background: ' + color + ';">');
        html.push('            <svg width="50" height="50" viewBox="0 0 50 50">');
        html.push('                <path d="M25 10 L30 20 L40 20 L32.5 27.5 L35 37.5 L25 30 L15 37.5 L17.5 27.5 L10 20 L20 20 Z" fill="white"/>');
        html.push('            </svg>');
        html.push('        </div>');
        html.push('        <div class="agent-header-content">');
        html.push('            <h3 class="agent-card-title">' + this._escapeHTML(agent.name) + '</h3>');
        if (agent.description) {
            html.push('            <div class="agent-header-description">' + this._escapeHTML(agent.description) + '</div>');
        }
        html.push('        </div>');
        html.push('        <div class="expand-icon">▼</div>');
        html.push('    </div>');

        // Agent Details (expandable)
        html.push('    <div class="agent-card-details ' + (isExpanded ? '' : 'collapsed') + '">');

        // Actions/Role Section
        if (agent.role || agent.description) {
            html.push('        <div class="actions-section">');
            html.push('            <h4 class="section-label">ACTIONS</h4>');
            if (agent.description) {
                html.push('            <p class="agent-description">' + this._escapeHTML(agent.description) + '</p>');
            }
            if (agent.role) {
                html.push('            <p class="agent-role-text"><strong>Role:</strong> ' + this._escapeHTML(agent.role) + '</p>');
            }
            html.push('        </div>');
        }

        // Instructions (expandable)
        if (agent.instructions) {
            html.push('        <div class="detail-section">');
            html.push('            <div class="detail-header" onclick="toggleDetail(\\'instructions-' + index + '\\')">');
            html.push('                <span class="detail-label">Agent Instructions</span>');
            html.push('                <span class="detail-toggle">+</span>');
            html.push('            </div>');
            html.push('            <div id="instructions-' + index + '" class="detail-content collapsed">');
            html.push('                <div class="detail-box">' + this._escapeHTML(agent.instructions) + '</div>');
            html.push('            </div>');
            html.push('        </div>');
        }

        // Compiled Handbook (expandable)
        if (agent.compiled_handbook) {
            html.push('        <div class="detail-section">');
            html.push('            <div class="detail-header" onclick="toggleDetail(\\'handbook-' + index + '\\')">');
            html.push('                <span class="detail-label">Compiled Handbook</span>');
            html.push('                <span class="detail-toggle">+</span>');
            html.push('            </div>');
            html.push('            <div id="handbook-' + index + '" class="detail-content collapsed">');
            html.push('                <div class="detail-box">' + this._escapeHTML(agent.compiled_handbook) + '</div>');
            html.push('            </div>');
            html.push('        </div>');
        }

        // Tools Section - Always visible when agent is expanded
        var agentTools = this._getAgentTools(agent.sys_id, exportPackage);

        html.push('        <div class="tools-always-visible">');
        html.push('            <h4 class="section-label">TOOLS (' + agentTools.length + ')</h4>');

        if (agentTools.length > 0) {
            html.push('            <div class="tools-grid">');

            for (var i = 0; i < agentTools.length; i++) {
                var toolMapping = agentTools[i];
                var tool = this._findToolBySysId(toolMapping.tool.sys_id, exportPackage);

                if (tool) {
                    html.push(this._generateCompactPresentationToolCard(tool, index, i));
                }
            }

            html.push('            </div>'); // tools-grid
        } else {
            html.push('            <div class="no-tools-message">No tools assigned to this agent</div>');
            gs.info('Agent tool mappings check - looking for agent sys_id: ' + agent.sys_id);
            for (var j = 0; j < exportPackage.agent_tool_m2m.length; j++) {
                var mapping = exportPackage.agent_tool_m2m[j];
                gs.info('Mapping ' + j + ' - Agent: ' + (mapping.agent ? mapping.agent.sys_id : 'null'));
            }
        }

        html.push('        </div>'); // tools-always-visible

        html.push('    </div>'); // agent-card-details
        html.push('</div>'); // presentation-agent-card

        return html.join('\\n');
    },

    /**
     * Generate compact presentation-style tool card with description and schema always visible
     */
    _generateCompactPresentationToolCard: function(tool, agentIndex, toolIndex) {
        var html = [];
        var toolId = 'tool_' + agentIndex + '_' + toolIndex;

        html.push('<div class="compact-tool-card">');

        // Tool header - always visible
        html.push('    <div class="compact-tool-header">');
        html.push('        <span class="compact-tool-name">' + this._escapeHTML(tool.name) + '</span>');
        if (tool.type) {
            html.push('        <span class="compact-tool-type">' + this._escapeHTML(tool.type) + '</span>');
        }
        html.push('    </div>');

        // Tool description - always visible
        if (tool.description) {
            html.push('    <div class="compact-tool-description">' + this._escapeHTML(tool.description) + '</div>');
        }

        // Input schema - expandable section
        // Check multiple possible schema locations: input_schema, configuration.inputs, inputs, etc.
        var schemaSource = tool.input_schema || tool.inputs || null;
        var schemaLocation = null;

        if (tool.input_schema) {
            schemaLocation = 'input_schema';
        } else if (tool.inputs) {
            schemaLocation = 'inputs';
        }

        // If no direct schema, check if configuration contains inputs
        if (!schemaSource && tool.configuration) {
            try {
                var config = typeof tool.configuration === 'string' ? JSON.parse(tool.configuration) : tool.configuration;
                if (config.inputs) {
                    schemaSource = config.inputs;
                    schemaLocation = 'configuration.inputs';
                } else if (config.input_schema) {
                    schemaSource = config.input_schema;
                    schemaLocation = 'configuration.input_schema';
                } else if (config.parameters) {
                    schemaSource = config.parameters;
                    schemaLocation = 'configuration.parameters';
                }
            } catch (e) {
                // Configuration is not JSON, ignore
            }
        }

        // For SUBFLOW tools, input_schema is often empty and the actual schema is in the Flow record
        if (!schemaSource && tool.type && (tool.type === 'SUBFLOW' || tool.type.toLowerCase().indexOf('subflow') > -1)) {
            gs.info('[SUBFLOW] Processing tool: ' + tool.name);
            var flowSysId = null;

            // target_document can be either a string (sys_id) or an object with sys_id
            if (typeof tool.target_document === 'string') {
                flowSysId = tool.target_document;
                gs.info('[SUBFLOW]   target_document is string: ' + flowSysId);
            } else if (tool.target_document && tool.target_document.sys_id) {
                flowSysId = tool.target_document.sys_id;
                gs.info('[SUBFLOW]   target_document is object with sys_id: ' + flowSysId);
            } else {
                gs.info('[SUBFLOW]   target_document type: ' + typeof tool.target_document);
                gs.info('[SUBFLOW]   target_document value: ' + tool.target_document);
            }

            if (flowSysId) {
                // Look up the Flow record to get the input schema
                // Flows are typically in sys_hub_flow or sys_flow tables
                var flowTables = ['sys_hub_flow', 'sys_flow'];

                for (var t = 0; t < flowTables.length; t++) {
                    try {
                        gs.info('[SUBFLOW]   Checking table: ' + flowTables[t]);
                        var flowGr = new GlideRecord(flowTables[t]);
                        if (flowGr.get(flowSysId)) {
                            gs.info('[SUBFLOW]   Found Flow record in ' + flowTables[t]);

                            // List all fields in the Flow record
                            var fields = flowGr.getFields();
                            var fieldNames = [];
                            for (var f = 0; f < fields.size(); f++) {
                                fieldNames.push(fields.get(f).getName());
                            }
                            gs.info('[SUBFLOW]   Flow fields: ' + fieldNames.join(', '));

                            // Check various possible fields where inputs might be stored
                            if (flowGr.isValidField('inputs') && flowGr.getValue('inputs')) {
                                schemaSource = flowGr.getValue('inputs');
                                schemaLocation = flowTables[t] + '.inputs';
                                gs.info('[SUBFLOW]   ✓ Found schema in ' + schemaLocation);
                                break;
                            } else if (flowGr.isValidField('input_schema') && flowGr.getValue('input_schema')) {
                                schemaSource = flowGr.getValue('input_schema');
                                schemaLocation = flowTables[t] + '.input_schema';
                                gs.info('[SUBFLOW]   ✓ Found schema in ' + schemaLocation);
                                break;
                            } else if (flowGr.isValidField('attributes') && flowGr.getValue('attributes')) {
                                // Check if attributes contains inputs
                                try {
                                    var attrs = JSON.parse(flowGr.getValue('attributes'));
                                    if (attrs.inputs) {
                                        schemaSource = attrs.inputs;
                                        schemaLocation = flowTables[t] + '.attributes.inputs';
                                        gs.info('[SUBFLOW]   ✓ Found schema in ' + schemaLocation);
                                        break;
                                    }
                                } catch (e) {
                                    gs.info('[SUBFLOW]   attributes is not valid JSON');
                                }
                            }

                            // If not found in Flow record, check related input table
                            if (!schemaSource) {
                                gs.info('[SUBFLOW]   Checking sys_hub_flow_input table');
                                try {
                                    var inputGr = new GlideRecord('sys_hub_flow_input');
                                    // The field linking to flow is 'model', not 'flow'
                                    inputGr.addQuery('model', flowSysId);
                                    inputGr.query();

                                    var inputs = [];
                                    while (inputGr.next()) {
                                        // Use 'label' for user-friendly name, 'element' for technical name
                                        var inputName = inputGr.getValue('label') || inputGr.getValue('element') || inputGr.getValue('name');
                                        var inputDesc = inputGr.getValue('hint') || inputGr.getValue('help') || '';
                                        var isMandatory = inputGr.getValue('mandatory') === 'true' || inputGr.getValue('mandatory') === true;

                                        var input = {
                                            name: inputName,
                                            description: inputDesc,
                                            mandatory: isMandatory
                                        };
                                        inputs.push(input);
                                        gs.info('[SUBFLOW]     Found input: ' + inputName + (isMandatory ? ' (required)' : ''));
                                    }

                                    if (inputs.length > 0) {
                                        schemaSource = inputs;
                                        schemaLocation = 'sys_hub_flow_input';
                                        gs.info('[SUBFLOW]   ✓ Found ' + inputs.length + ' inputs in sys_hub_flow_input');
                                        break;
                                    } else {
                                        gs.info('[SUBFLOW]   No inputs found in sys_hub_flow_input');
                                    }
                                } catch (inputErr) {
                                    gs.info('[SUBFLOW]   Error querying sys_hub_flow_input: ' + inputErr.message);
                                }
                            }
                        } else {
                            gs.info('[SUBFLOW]   Flow record not found in ' + flowTables[t]);
                        }
                    } catch (e) {
                        gs.info('[SUBFLOW]   Error checking ' + flowTables[t] + ': ' + e.message);
                    }
                }

                if (!schemaSource) {
                    gs.info('[SUBFLOW]   ✗ No schema found for this SUBFLOW tool');
                }
            } else {
                gs.info('[SUBFLOW]   No flowSysId to look up');
            }
        }

        // For Integration Hub Action tools, input_schema is often empty and the actual schema is in sys_hub_action_input
        // Check if target_document_table indicates this is an action from sys_hub_action_type_definition
        if (!schemaSource && tool.target_document) {
            var isIntegrationHubAction = false;

            // Check if target_document_table indicates this is an integration hub action
            if (tool.target_document_table) {
                var targetTable = typeof tool.target_document_table === 'string' ? tool.target_document_table :
                                 (tool.target_document_table.sys_id || tool.target_document_table.display_value || '');
                isIntegrationHubAction = targetTable === 'sys_hub_action_type_definition' ||
                                        targetTable.toLowerCase().indexOf('action') > -1;
            } else if (tool.type && tool.type.toLowerCase &&
                      (tool.type.toLowerCase() === 'action' || tool.type.toLowerCase().indexOf('ih_action') > -1)) {
                isIntegrationHubAction = true;
            }

            if (isIntegrationHubAction) {
                gs.info('[IH_ACTION] Processing tool: ' + tool.name);
                gs.info('[IH_ACTION]   Tool type: ' + tool.type);
                gs.info('[IH_ACTION]   target_document_table: ' + tool.target_document_table);
                var actionSysId = null;

                // target_document can be either a string (sys_id) or an object with sys_id
                if (typeof tool.target_document === 'string') {
                    actionSysId = tool.target_document;
                    gs.info('[IH_ACTION]   target_document is string: ' + actionSysId);
                } else if (tool.target_document && tool.target_document.sys_id) {
                    actionSysId = tool.target_document.sys_id;
                    gs.info('[IH_ACTION]   target_document is object with sys_id: ' + actionSysId);
                } else {
                    gs.info('[IH_ACTION]   target_document type: ' + typeof tool.target_document);
                    gs.info('[IH_ACTION]   target_document value: ' + JSON.stringify(tool.target_document));
                }

                if (actionSysId) {
                    // Look up inputs from sys_hub_action_input table
                    // Note: The field linking to the action might be 'action_type', 'action_type_definition', or similar
                    gs.info('[IH_ACTION]   Checking sys_hub_action_input table for action: ' + actionSysId);

                    // First, let's discover what fields are available in sys_hub_action_input
                    try {
                        var discoveryGr = new GlideRecord('sys_hub_action_input');
                        discoveryGr.setLimit(1);
                        discoveryGr.query();
                        if (discoveryGr.next()) {
                            var inputFields = discoveryGr.getFields();
                            var inputFieldNames = [];
                            for (var df = 0; df < inputFields.size(); df++) {
                                inputFieldNames.push(inputFields.get(df).getName());
                            }
                            gs.info('[IH_ACTION]   Available fields in sys_hub_action_input: ' + inputFieldNames.join(', '));
                        }
                    } catch (discoveryErr) {
                        gs.info('[IH_ACTION]   Could not discover fields: ' + discoveryErr.message);
                    }

                    // Try different possible field names that might link to the action
                    // Based on field discovery, 'model' is the correct field (similar to sys_hub_flow_input)
                    var possibleFieldNames = ['model', 'action_type', 'action_type_definition', 'action', 'parent'];
                    var actionInputs = [];
                    var foundInputs = false;

                    for (var fn = 0; fn < possibleFieldNames.length; fn++) {
                        var fieldName = possibleFieldNames[fn];
                        try {
                            gs.info('[IH_ACTION]   Trying field name: ' + fieldName);
                            var actionInputGr = new GlideRecord('sys_hub_action_input');
                            actionInputGr.addQuery(fieldName, actionSysId);
                            actionInputGr.orderBy('order');
                            actionInputGr.query();

                            gs.info('[IH_ACTION]   Query executed with field "' + fieldName + '", checking results...');
                            var tempInputs = [];
                            while (actionInputGr.next()) {
                                // Use 'label' for user-friendly name, 'name' for technical name
                                var inputName = actionInputGr.getValue('label') || actionInputGr.getValue('name');
                                var inputDesc = actionInputGr.getValue('description') || actionInputGr.getValue('hint') || '';
                                var isMandatory = actionInputGr.getValue('mandatory') === 'true' || actionInputGr.getValue('mandatory') === true;

                                var actionInput = {
                                    name: inputName,
                                    description: inputDesc,
                                    mandatory: isMandatory
                                };
                                tempInputs.push(actionInput);
                                gs.info('[IH_ACTION]     Found input: ' + inputName + (isMandatory ? ' (required)' : ''));
                            }

                            if (tempInputs.length > 0) {
                                actionInputs = tempInputs;
                                schemaSource = actionInputs;
                                schemaLocation = 'sys_hub_action_input';
                                foundInputs = true;
                                gs.info('[IH_ACTION]   ✓ Found ' + actionInputs.length + ' inputs using field "' + fieldName + '"');
                                break;
                            } else {
                                gs.info('[IH_ACTION]   No inputs found using field "' + fieldName + '"');
                            }
                        } catch (fieldErr) {
                            gs.info('[IH_ACTION]   Error with field "' + fieldName + '": ' + fieldErr.message);
                            // Continue to next field name
                        }
                    }

                    if (!foundInputs) {
                        gs.info('[IH_ACTION]   No inputs found in sys_hub_action_input for action sys_id: ' + actionSysId);
                        gs.info('[IH_ACTION]   Attempting to query sys_hub_action_type_definition to verify action exists...');

                        // Check if the action exists
                        try {
                            var actionGr = new GlideRecord('sys_hub_action_type_definition');
                            if (actionGr.get(actionSysId)) {
                                gs.info('[IH_ACTION]   Action found: ' + actionGr.getValue('name'));
                                gs.info('[IH_ACTION]   Action sys_id verified: ' + actionSysId);
                            } else {
                                gs.info('[IH_ACTION]   Action NOT found in sys_hub_action_type_definition with sys_id: ' + actionSysId);
                            }
                        } catch (actionErr) {
                            gs.info('[IH_ACTION]   Error verifying action: ' + actionErr.message);
                        }
                    }
                } else {
                    gs.info('[IH_ACTION]   No actionSysId to look up');
                }
            }
        }

        if (schemaSource) {
            html.push('    <div class="tool-schema-section">');
            html.push('        <div class="tool-schema-header" onclick="toggleToolSchema(\\'' + toolId + '\\')">');
            html.push('            <span class="tool-schema-label">Input Schema</span>');
            html.push('            <span class="tool-schema-toggle" id="' + toolId + '_toggle">+</span>');
            html.push('        </div>');
            html.push('        <div class="tool-schema-content collapsed" id="' + toolId + '_content">');

            try {
                var schema = typeof schemaSource === 'string' ? JSON.parse(schemaSource) : schemaSource;

                // Handle two schema formats:
                // 1. ServiceNow array format: [{name: "param", description: "...", mandatory: true}]
                // 2. Standard JSON Schema format: {properties: {...}, required: [...]}

                var hasData = false;

                // Check if it's ServiceNow array format
                if (Array.isArray(schema) && schema.length > 0) {
                    html.push('            <div class="schema-fields-detailed">');
                    for (var i = 0; i < schema.length; i++) {
                        var param = schema[i];
                        if (param.name) {
                            var paramName = param.name;
                            var paramDesc = param.description || '';
                            var isMandatory = param.mandatory === true || param.mandatory === 'true';

                            html.push('                <div class="schema-field-detailed">');
                            html.push('                    <div class="schema-field-header">');
                            html.push('                        <span class="field-name">' + this._escapeHTML(paramName) + '</span>');
                            html.push('                        <span class="field-type">string</span>');
                            if (isMandatory) {
                                html.push('                        <span class="field-required">*</span>');
                            }
                            html.push('                    </div>');

                            // Show parameter description
                            if (paramDesc) {
                                html.push('                    <div class="field-description">' + this._escapeHTML(paramDesc) + '</div>');
                            }
                            html.push('                </div>');
                            hasData = true;
                        }
                    }
                    html.push('            </div>'); // schema-fields-detailed
                }
                // Check if it's standard JSON Schema format
                else if (schema && schema.properties) {
                    html.push('            <div class="schema-fields-detailed">');
                    for (var prop in schema.properties) {
                        if (schema.properties.hasOwnProperty(prop)) {
                            var field = schema.properties[prop];
                            var isRequired = schema.required && schema.required.indexOf(prop) !== -1;
                            var fieldType = field.type || 'any';

                            html.push('                <div class="schema-field-detailed">');
                            html.push('                    <div class="schema-field-header">');
                            html.push('                        <span class="field-name">' + this._escapeHTML(prop) + '</span>');
                            html.push('                        <span class="field-type">' + this._escapeHTML(fieldType) + '</span>');
                            if (isRequired) {
                                html.push('                        <span class="field-required">*</span>');
                            }
                            html.push('                    </div>');

                            // Show field description if available
                            if (field.description) {
                                html.push('                    <div class="field-description">' + this._escapeHTML(field.description) + '</div>');
                            }
                            html.push('                </div>');
                            hasData = true;
                        }
                    }
                    html.push('            </div>'); // schema-fields-detailed
                }

                if (!hasData) {
                    html.push('            <div class="schema-empty">No input parameters defined</div>');
                }
            } catch (e) {
                html.push('            <div class="schema-error">Error parsing schema: ' + this._escapeHTML(e.message) + '</div>');
            }
            html.push('        </div>'); // tool-schema-content
            html.push('    </div>'); // tool-schema-section
        }

        html.push('</div>'); // compact-tool-card

        return html.join('\\n');
    },

    /**
     * Generate presentation-style tool card (deprecated - kept for backward compatibility)
     */
    _generatePresentationToolCard: function(tool, agentIndex, toolIndex) {
        return this._generateCompactPresentationToolCard(tool, agentIndex, toolIndex);
    },

    /**
     * Find tool by sys_id
     */
    _findToolBySysId: function(sysId, exportPackage) {
        for (var i = 0; i < exportPackage.tools.length; i++) {
            if (exportPackage.tools[i].sys_id === sysId) {
                return exportPackage.tools[i];
            }
        }
        return null;
    },

    /**
     * Generate HTML header with CSS and ServiceNow branding
     */
    _getHTMLHeader: function(title) {
        var html = [];
        html.push('<!DOCTYPE html>');
        html.push('<html lang="en">');
        html.push('<head>');
        html.push('    <meta charset="UTF-8">');
        html.push('    <meta name="viewport" content="width=device-width, initial-scale=1.0">');
        html.push('    <title>' + this._escapeHTML(title) + '</title>');
        html.push('    <style>');
        html.push(this._getCSS());
        html.push('    </style>');
        html.push('</head>');
        html.push('<body>');
        html.push('    <div class="sn-header">');
        html.push('        <div class="sn-logo">service<span class="sn-logo-now">now</span></div>');
        html.push('        <div class="sn-tagline">AI Agent Documentation</div>');
        html.push('    </div>');
        return html.join('\\n');
    },

    /**
     * Generate HTML footer with JavaScript for collapsible sections
     */
    _getHTMLFooter: function() {
        var html = [];
        html.push('<script>');
        html.push('document.addEventListener("DOMContentLoaded", function() {');
        html.push('    // Add click handlers to all section headers');
        html.push('    var headers = document.querySelectorAll(".section-header");');
        html.push('    headers.forEach(function(header) {');
        html.push('        header.addEventListener("click", function() {');
        html.push('            // Toggle collapsed class on header');
        html.push('            this.classList.toggle("collapsed");');
        html.push('            ');
        html.push('            // Toggle collapsed class on corresponding content');
        html.push('            var content = this.nextElementSibling;');
        html.push('            if (content && content.classList.contains("section-content")) {');
        html.push('                content.classList.toggle("collapsed");');
        html.push('            }');
        html.push('        });');
        html.push('    });');
        html.push('});');
        html.push('</script>');
        html.push('</body>');
        html.push('</html>');
        return html.join('\\n');
    },

    /**
     * Generate HTML header for presentation mode
     */
    _getPresentationHTMLHeader: function(title) {
        var html = [];
        html.push('<!DOCTYPE html>');
        html.push('<html lang="en">');
        html.push('<head>');
        html.push('    <meta charset="UTF-8">');
        html.push('    <meta name="viewport" content="width=device-width, initial-scale=1.0">');
        html.push('    <title>' + this._escapeHTML(title) + ' - ServiceNow</title>');
        html.push('    <style>');
        html.push(this._getPresentationCSS());
        html.push('    </style>');
        html.push('</head>');
        html.push('<body>');
        html.push('    <div class="sn-header">');
        html.push('        <div class="sn-logo">service<span class="sn-logo-now">now</span></div>');
        html.push('        <div class="sn-tagline">AI Agent Orchestration</div>');
        html.push('    </div>');
        return html.join('\\n');
    },

    /**
     * Generate HTML footer for presentation mode with JavaScript
     */
    _getPresentationHTMLFooter: function() {
        var html = [];
        html.push('<script>');
        html.push('// Toggle agent card expand/collapse');
        html.push('function toggleAgentCard(index) {');
        html.push('    var card = document.querySelector(\\'.presentation-agent-card[data-agent-id="\\' + index + \\'"]\\');');
        html.push('    if (!card) return;');
        html.push('    ');
        html.push('    card.classList.toggle(\\'expanded\\');');
        html.push('    var details = card.querySelector(\\'.agent-card-details\\');');
        html.push('    details.classList.toggle(\\'collapsed\\');');
        html.push('}');
        html.push('');
        html.push('// Toggle detail sections (instructions, handbook, tools)');
        html.push('function toggleDetail(id) {');
        html.push('    var element = document.getElementById(id);');
        html.push('    if (!element) return;');
        html.push('    ');
        html.push('    element.classList.toggle(\\'collapsed\\');');
        html.push('    ');
        html.push('    // Find and toggle the toggle icon');
        html.push('    var header = element.previousElementSibling;');
        html.push('    if (header) {');
        html.push('        var toggle = header.querySelector(\\'.detail-toggle\\');');
        html.push('        if (toggle) {');
        html.push('            toggle.textContent = element.classList.contains(\\'collapsed\\') ? \\'+\\' : \\'−\\';');
        html.push('        }');
        html.push('    }');
        html.push('}');
        html.push('');
        html.push('// Toggle tool schema expand/collapse');
        html.push('function toggleToolSchema(toolId) {');
        html.push('    var content = document.getElementById(toolId + \\'_content\\');');
        html.push('    var toggle = document.getElementById(toolId + \\'_toggle\\');');
        html.push('    if (!content || !toggle) return;');
        html.push('    ');
        html.push('    content.classList.toggle(\\'collapsed\\');');
        html.push('    toggle.textContent = content.classList.contains(\\'collapsed\\') ? \\'+\\' : \\'−\\';');
        html.push('}');
        html.push('');
        html.push('// Toggle workflow card expand/collapse');
        html.push('function toggleWorkflowCard() {');
        html.push('    var card = document.querySelector(\\'.workflow-hero\\');');
        html.push('    if (!card) return;');
        html.push('    ');
        html.push('    var details = card.querySelector(\\'.workflow-details\\');');
        html.push('    var expandIcon = card.querySelector(\\'.workflow-expand-icon\\');');
        html.push('    ');
        html.push('    if (details && expandIcon) {');
        html.push('        details.classList.toggle(\\'collapsed\\');');
        html.push('        expandIcon.textContent = details.classList.contains(\\'collapsed\\') ? \\'▼\\' : \\'▲\\';');
        html.push('    }');
        html.push('}');
        html.push('');
        html.push('// Toggle workflow detail sections (base plan, triggers, etc.)');
        html.push('function toggleWorkflowDetail(id) {');
        html.push('    var element = document.getElementById(id);');
        html.push('    if (!element) return;');
        html.push('    ');
        html.push('    element.classList.toggle(\\'collapsed\\');');
        html.push('    ');
        html.push('    // Find and toggle the toggle icon');
        html.push('    var header = element.previousElementSibling;');
        html.push('    if (header) {');
        html.push('        var toggle = header.querySelector(\\'.workflow-detail-toggle\\');');
        html.push('        if (toggle) {');
        html.push('            toggle.textContent = element.classList.contains(\\'collapsed\\') ? \\'+\\' : \\'−\\';');
        html.push('        }');
        html.push('    }');
        html.push('}');
        html.push('</script>');
        html.push('</body>');
        html.push('</html>');
        return html.join('\\n');
    },

    /**
     * Generate HTML header for marketing mode
     */
    _getMarketingHTMLHeader: function(title) {
        var html = [];
        html.push('<!DOCTYPE html>');
        html.push('<html lang="en">');
        html.push('<head>');
        html.push('    <meta charset="UTF-8">');
        html.push('    <meta name="viewport" content="width=device-width, initial-scale=1.0">');
        html.push('    <title>' + this._escapeHTML(title) + ' - ServiceNow</title>');
        html.push('    <style>');
        html.push(this._getMarketingCSS());
        html.push('    </style>');
        html.push('</head>');
        html.push('<body>');
        html.push('    <div class="sn-header">');
        html.push('        <div class="sn-logo">service<span class="sn-logo-now">now</span></div>');
        html.push('        <div class="sn-tagline">AI-Powered Workflows</div>');
        html.push('    </div>');
        return html.join('\\n');
    },

    /**
     * Generate HTML footer for marketing mode
     */
    _getMarketingHTMLFooter: function() {
        var html = [];
        html.push('<script>');
        html.push('// Add smooth scroll behavior');
        html.push('document.addEventListener("DOMContentLoaded", function() {');
        html.push('    document.querySelectorAll(\\'a[href^="#"]\\').forEach(anchor => {');
        html.push('        anchor.addEventListener("click", function (e) {');
        html.push('            e.preventDefault();');
        html.push('            const target = document.querySelector(this.getAttribute("href"));');
        html.push('            if (target) {');
        html.push('                target.scrollIntoView({ behavior: "smooth", block: "start" });');
        html.push('            }');
        html.push('        });');
        html.push('    });');
        html.push('});');
        html.push('</script>');
        html.push('</body>');
        html.push('</html>');
        return html.join('\\n');
    },

    /**
     * Get CSS styles for presentation mode
     */
    _getPresentationCSS: function() {
        return \`
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Gilroy', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            background: #032D42;
            color: #ffffff;
            line-height: 1.6;
            -webkit-font-smoothing: antialiased;
        }

        .sn-header {
            background: #021D2E;
            padding: 20px 40px;
            border-bottom: 3px solid #82D35E;
        }

        .sn-logo {
            font-size: 1.8em;
            font-weight: bold;
            color: #ffffff;
            letter-spacing: 0.5px;
        }

        .sn-logo-now {
            color: #82D35E;
        }

        .sn-tagline {
            color: #8fa8b8;
            font-size: 0.9em;
            margin-top: 5px;
        }

        .presentation-container {
            max-width: 1400px;
            margin: 0 auto;
            padding: 20px 25px;
        }

        /* Workflow Hero Card - Expandable */
        .workflow-hero {
            background: linear-gradient(135deg, #05445E 0%, #032D42 100%);
            border-radius: 12px;
            margin-bottom: 20px;
            box-shadow: 0 2px 15px rgba(0,0,0,0.3);
            border: 2px solid #82D35E;
            overflow: hidden;
        }

        .workflow-header {
            display: flex;
            align-items: center;
            gap: 20px;
            padding: 20px 25px;
            cursor: pointer;
            transition: background 0.2s;
        }

        .workflow-header:hover {
            background: rgba(130, 211, 94, 0.05);
        }

        .workflow-icon {
            flex-shrink: 0;
        }

        .workflow-content {
            flex: 1;
        }

        .workflow-title {
            font-size: 1.5em;
            color: #82D35E;
            margin-bottom: 6px;
            font-weight: 700;
        }

        .workflow-description {
            font-size: 0.95em;
            color: #d4e5f0;
            line-height: 1.5;
        }

        .workflow-expand-icon {
            flex-shrink: 0;
            font-size: 1.2em;
            color: #82D35E;
            transition: transform 0.3s;
            user-select: none;
        }

        .workflow-details {
            max-height: 2000px;
            opacity: 1;
            overflow: hidden;
            transition: max-height 0.3s ease, opacity 0.3s ease;
            padding: 0 25px 20px 25px;
        }

        .workflow-details.collapsed {
            max-height: 0;
            opacity: 0;
            padding: 0;
        }

        .workflow-section {
            margin-top: 15px;
            padding: 15px;
            background: rgba(3, 45, 66, 0.5);
            border-radius: 8px;
            border-left: 3px solid #82D35E;
        }

        .workflow-section-label {
            font-size: 0.7em;
            font-weight: 700;
            color: #82D35E;
            letter-spacing: 1.5px;
            margin-bottom: 10px;
        }

        .workflow-section-text {
            color: #d4e5f0;
            line-height: 1.6;
            font-size: 0.95em;
        }

        .workflow-metadata {
            color: #d4e5f0;
            margin: 8px 0;
            font-size: 0.9em;
        }

        .workflow-detail-section {
            margin-top: 15px;
        }

        .workflow-detail-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 12px 15px;
            background: rgba(130, 211, 94, 0.08);
            border-radius: 6px;
            cursor: pointer;
            transition: background 0.2s;
            border: 1px solid rgba(130, 211, 94, 0.15);
        }

        .workflow-detail-header:hover {
            background: rgba(130, 211, 94, 0.15);
        }

        .workflow-detail-label {
            font-size: 0.85em;
            font-weight: 600;
            color: #82D35E;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .workflow-detail-toggle {
            font-size: 1.2em;
            color: #82D35E;
            font-weight: 300;
            line-height: 1;
        }

        .workflow-detail-content {
            max-height: 800px;
            opacity: 1;
            overflow: hidden;
            transition: max-height 0.3s ease, opacity 0.3s ease;
            padding: 15px 0;
        }

        .workflow-detail-content.collapsed {
            max-height: 0;
            opacity: 0;
            padding: 0;
        }

        .workflow-detail-box {
            background: #021D2E;
            border-radius: 6px;
            padding: 15px;
            color: #d4e5f0;
            line-height: 1.6;
            font-size: 0.9em;
            white-space: pre-wrap;
            max-height: 600px;
            overflow-y: auto;
        }

        .workflow-detail-box::-webkit-scrollbar {
            width: 6px;
        }

        .workflow-detail-box::-webkit-scrollbar-track {
            background: rgba(3, 45, 66, 0.5);
        }

        .workflow-detail-box::-webkit-scrollbar-thumb {
            background: #82D35E;
            border-radius: 3px;
        }

        .trigger-item {
            background: rgba(3, 45, 66, 0.5);
            border-radius: 6px;
            padding: 12px 15px;
            margin-bottom: 10px;
            border-left: 3px solid #4a90e2;
        }

        .trigger-item:last-child {
            margin-bottom: 0;
        }

        .trigger-name {
            font-size: 0.95em;
            font-weight: 600;
            color: #4a90e2;
            margin-bottom: 8px;
        }

        .trigger-field {
            font-size: 0.85em;
            color: #d4e5f0;
            margin: 4px 0;
            line-height: 1.4;
        }

        .trigger-field strong {
            color: #82D35E;
        }

        /* Agent Team Section */
        .agent-team-section {
            margin-top: 20px;
        }

        .team-header {
            font-size: 0.75em;
            font-weight: 700;
            color: #8fa8b8;
            letter-spacing: 2px;
            margin-bottom: 15px;
            padding-bottom: 8px;
            border-bottom: 1px solid #05445E;
        }

        .agents-flow {
            display: grid;
            gap: 12px;
        }

        /* Presentation Agent Card */
        .presentation-agent-card {
            background: #05445E;
            border-radius: 12px;
            border: 2px solid #29B6A6;
            overflow: hidden;
            transition: all 0.3s ease;
        }

        .presentation-agent-card.expanded {
            border-color: #82D35E;
            box-shadow: 0 4px 20px rgba(130, 211, 94, 0.2);
        }

        .agent-card-header {
            display: flex;
            align-items: center;
            padding: 15px 20px;
            cursor: pointer;
            gap: 15px;
            transition: background 0.2s;
        }

        .agent-card-header:hover {
            background: rgba(130, 211, 94, 0.08);
        }

        .agent-icon {
            width: 60px;
            height: 60px;
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        }

        .agent-header-content {
            flex: 1;
        }

        .agent-card-title {
            font-size: 1.15em;
            color: #ffffff;
            margin-bottom: 5px;
            font-weight: 600;
        }

        .agent-header-description {
            color: #82D35E;
            font-size: 0.85em;
            line-height: 1.4;
            padding: 6px 10px;
            background: rgba(130, 211, 94, 0.12);
            border-radius: 6px;
            border: 1px solid rgba(130, 211, 94, 0.25);
            margin-top: 4px;
        }

        .expand-icon {
            font-size: 1.3em;
            color: #82D35E;
            transition: transform 0.3s;
        }

        .presentation-agent-card.expanded .expand-icon {
            transform: rotate(180deg);
        }

        /* Agent Card Details */
        .agent-card-details {
            max-height: 3000px;
            opacity: 1;
            overflow: hidden;
            transition: max-height 0.5s ease, opacity 0.3s ease;
            padding: 0 20px 15px 20px;
        }

        .agent-card-details.collapsed {
            max-height: 0;
            opacity: 0;
            padding-top: 0;
            padding-bottom: 0;
        }

        .actions-section {
            margin-bottom: 12px;
            padding-bottom: 12px;
            border-bottom: 1px solid #29B6A6;
        }

        .section-label {
            font-size: 0.7em;
            font-weight: 700;
            color: #8fa8b8;
            letter-spacing: 1.5px;
            margin-bottom: 8px;
        }

        .agent-description {
            color: #d4e5f0;
            font-size: 0.9em;
            line-height: 1.5;
        }

        .agent-role-text {
            color: #b8d0dd;
            font-size: 0.85em;
            margin-top: 6px;
        }

        /* Detail Sections (Instructions, Handbook) */
        .detail-section {
            margin: 10px 0;
        }

        .detail-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 10px 14px;
            background: rgba(130, 211, 94, 0.08);
            border-radius: 6px;
            cursor: pointer;
            transition: background 0.2s;
            border: 1px solid rgba(130, 211, 94, 0.15);
        }

        .detail-header:hover {
            background: rgba(130, 211, 94, 0.15);
        }

        .detail-label {
            font-weight: 600;
            color: #82D35E;
            font-size: 0.85em;
        }

        .detail-toggle {
            font-size: 1.2em;
            color: #82D35E;
            font-weight: 300;
            line-height: 1;
        }

        .detail-content {
            max-height: 400px;
            opacity: 1;
            overflow: hidden;
            transition: max-height 0.3s ease, opacity 0.3s ease;
            padding: 12px 0;
        }

        .detail-content.collapsed {
            max-height: 0;
            opacity: 0;
            padding: 0;
        }

        .detail-box {
            background: #021D2E;
            border-left: 3px solid #82D35E;
            padding: 12px;
            border-radius: 6px;
            color: #d4e5f0;
            font-family: 'Courier New', monospace;
            font-size: 0.85em;
            line-height: 1.5;
            white-space: pre-line;
            max-height: 250px;
            overflow-y: auto;
        }

        .detail-box::-webkit-scrollbar {
            width: 5px;
        }

        .detail-box::-webkit-scrollbar-track {
            background: rgba(2, 29, 46, 0.5);
        }

        .detail-box::-webkit-scrollbar-thumb {
            background: #82D35E;
            border-radius: 3px;
        }

        /* Tools Section - Always Visible */
        .tools-always-visible {
            margin-top: 12px;
            padding-top: 12px;
            border-top: 1px solid #29B6A6;
        }

        .tools-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
            gap: 10px;
            margin-top: 8px;
            align-items: stretch;
        }

        /* Compact Tool Card - Always shows description and schema */
        .compact-tool-card {
            background: #021D2E;
            border: 1px solid #29B6A6;
            border-radius: 8px;
            padding: 12px;
            transition: all 0.2s;
            display: flex;
            flex-direction: column;
            height: 100%;
        }

        .compact-tool-card:hover {
            border-color: #82D35E;
            box-shadow: 0 2px 8px rgba(130, 211, 94, 0.15);
            transform: translateY(-1px);
        }

        .compact-tool-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 8px;
            gap: 8px;
        }

        .compact-tool-name {
            font-weight: 600;
            color: #82D35E;
            font-size: 0.9em;
            flex: 1;
        }

        .compact-tool-type {
            background: linear-gradient(90deg, #82D35E 0%, #29B6A6 100%);
            color: #032D42;
            padding: 2px 6px;
            border-radius: 8px;
            font-size: 0.65em;
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 0.3px;
        }

        .compact-tool-description {
            color: #b8d0dd;
            font-size: 0.8em;
            line-height: 1.4;
            margin-bottom: 8px;
            font-style: italic;
        }

        /* Tool Schema Expandable Section */
        .tool-schema-section {
            margin-top: auto;
            padding-top: 8px;
        }

        .tool-schema-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 6px 10px;
            background: rgba(130, 211, 94, 0.08);
            border-radius: 4px;
            cursor: pointer;
            transition: background 0.2s;
            border: 1px solid rgba(130, 211, 94, 0.15);
        }

        .tool-schema-header:hover {
            background: rgba(130, 211, 94, 0.15);
        }

        .tool-schema-label {
            font-size: 0.75em;
            font-weight: 600;
            color: #82D35E;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .tool-schema-toggle {
            font-size: 1em;
            color: #82D35E;
            font-weight: 300;
            line-height: 1;
        }

        .tool-schema-content {
            max-height: 500px;
            opacity: 1;
            overflow: hidden;
            transition: max-height 0.3s ease, opacity 0.3s ease;
            padding: 8px 0;
        }

        .tool-schema-content.collapsed {
            max-height: 0;
            opacity: 0;
            padding: 0;
        }

        .schema-fields-detailed {
            background: #021D2E;
            border-radius: 4px;
            padding: 10px;
            max-height: 400px;
            overflow-y: auto;
        }

        .schema-fields-detailed::-webkit-scrollbar {
            width: 4px;
        }

        .schema-fields-detailed::-webkit-scrollbar-track {
            background: rgba(3, 45, 66, 0.5);
        }

        .schema-fields-detailed::-webkit-scrollbar-thumb {
            background: #82D35E;
            border-radius: 2px;
        }

        .schema-field-detailed {
            padding: 8px 0;
            border-bottom: 1px solid rgba(41, 182, 166, 0.3);
        }

        .schema-field-detailed:last-child {
            border-bottom: none;
        }

        .schema-field-header {
            display: flex;
            align-items: center;
            gap: 8px;
            font-family: 'Courier New', monospace;
            font-size: 0.75em;
        }

        .field-name {
            color: #82D35E;
            font-weight: 600;
            flex: 1;
        }

        .field-type {
            color: #29B6A6;
            font-size: 0.9em;
        }

        .field-required {
            color: #ffb84d;
            font-weight: bold;
        }

        .field-description {
            color: #b8d0dd;
            font-size: 0.7em;
            margin-top: 4px;
            line-height: 1.4;
            padding-left: 4px;
            font-style: italic;
        }

        .schema-empty {
            color: #8fa8b8;
            font-size: 0.75em;
            font-style: italic;
            text-align: center;
            padding: 10px;
        }

        .schema-debug {
            color: #ffb84d;
            font-size: 0.7em;
            font-family: 'Courier New', monospace;
            text-align: center;
            padding: 8px;
            background: rgba(255, 184, 77, 0.1);
            border-radius: 4px;
            margin-top: 8px;
        }

        .schema-error {
            color: #ff6b6b;
            font-size: 0.75em;
            font-style: italic;
            text-align: center;
            padding: 10px;
        }

        .no-tools-message {
            color: #8fa8b8;
            font-size: 0.85em;
            font-style: italic;
            text-align: center;
            padding: 15px;
            background: rgba(130, 211, 94, 0.05);
            border-radius: 6px;
            border: 1px dashed #29B6A6;
        }

        @media print {
            .presentation-agent-card {
                page-break-inside: avoid;
            }

            .agent-card-details {
                max-height: none !important;
                opacity: 1 !important;
            }
        }
        \`;
    },

    /**
     * Get CSS styles with ServiceNow branding
     */
    _getCSS: function() {
        return \`
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            line-height: 1.6;
            color: #ffffff;
            background: #16384c;
            padding: 0;
        }

        .sn-header {
            background: #0a1f2e;
            padding: 20px 40px;
            border-bottom: 3px solid #81b441;
            margin-bottom: 0;
        }

        .sn-logo {
            font-size: 1.8em;
            font-weight: bold;
            color: #ffffff;
            letter-spacing: 0.5px;
        }

        .sn-logo-now {
            color: #81b441;
        }

        .sn-tagline {
            color: #8fa8b8;
            font-size: 0.9em;
            margin-top: 5px;
        }

        .documentation-container {
            max-width: 1200px;
            margin: 0 auto;
            background: #1a4a63;
            padding: 40px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        }

        h1 {
            color: #81b441;
            font-size: 2.8em;
            margin-bottom: 10px;
            border-bottom: 3px solid #81b441;
            padding-bottom: 15px;
            font-weight: 700;
        }

        h2 {
            color: #81b441;
            font-size: 1.9em;
            margin-top: 40px;
            margin-bottom: 20px;
            border-bottom: 2px solid #2d5f7a;
            padding-bottom: 10px;
            font-weight: 600;
        }

        h3 {
            color: #9fc96e;
            font-size: 1.5em;
            margin-top: 25px;
            margin-bottom: 15px;
            font-weight: 600;
        }

        h4 {
            color: #b8d48f;
            font-size: 1.2em;
            margin-top: 15px;
            margin-bottom: 10px;
            font-weight: 600;
        }

        .metadata {
            background: rgba(129, 180, 65, 0.1);
            border-left: 4px solid #81b441;
            padding: 20px;
            margin: 20px 0;
            border-radius: 6px;
        }

        .metadata-item {
            margin: 8px 0;
            color: #d4e5f0;
        }

        .metadata-label {
            font-weight: bold;
            color: #81b441;
            display: inline-block;
            min-width: 150px;
        }

        .toc {
            background: #0f2d3e;
            border: 2px solid #2d5f7a;
            padding: 25px;
            margin: 30px 0;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.2);
        }

        .toc h2 {
            margin-top: 0;
            font-size: 1.5em;
            border-bottom: 2px solid #81b441;
            padding-bottom: 10px;
        }

        .toc ul {
            list-style: none;
            padding-left: 0;
            margin-top: 15px;
        }

        .toc li {
            padding: 8px 0;
            border-bottom: 1px solid #2d5f7a;
        }

        .toc li:last-child {
            border-bottom: none;
        }

        .toc a {
            color: #81b441;
            text-decoration: none;
            font-weight: 500;
            transition: color 0.2s;
        }

        .toc a:hover {
            color: #9fc96e;
            text-decoration: underline;
        }

        .section {
            margin: 35px 0;
        }

        .collapsible-section {
            margin: 35px 0;
        }

        .section-header {
            cursor: pointer;
            user-select: none;
            position: relative;
            padding-right: 40px;
            transition: color 0.2s;
        }

        .section-header:hover {
            color: #9fc96e;
        }

        .section-header::after {
            content: '▼';
            position: absolute;
            right: 10px;
            top: 50%;
            transform: translateY(-50%);
            transition: transform 0.3s;
            font-size: 0.8em;
            color: #81b441;
        }

        .section-header.collapsed::after {
            transform: translateY(-50%) rotate(-90deg);
        }

        .section-content {
            max-height: 5000px;
            overflow: hidden;
            transition: max-height 0.3s ease-out, opacity 0.3s ease-out;
            opacity: 1;
        }

        .section-content.collapsed {
            max-height: 0;
            opacity: 0;
            transition: max-height 0.3s ease-in, opacity 0.3s ease-in;
        }

        .prompt-box {
            background: rgba(129, 180, 65, 0.15);
            border-left: 4px solid #81b441;
            padding: 25px;
            margin: 20px 0;
            border-radius: 6px;
            white-space: pre-line;
            font-family: 'Courier New', monospace;
            font-size: 0.95em;
            line-height: 1.6;
            color: #e8f4d9;
            box-shadow: 0 2px 6px rgba(0,0,0,0.2);
            max-height: 400px;
            overflow-y: auto;
            overflow-x: hidden;
        }

        .prompt-box::-webkit-scrollbar {
            width: 10px;
        }

        .prompt-box::-webkit-scrollbar-track {
            background: rgba(15, 45, 62, 0.5);
            border-radius: 5px;
        }

        .prompt-box::-webkit-scrollbar-thumb {
            background: #81b441;
            border-radius: 5px;
        }

        .prompt-box::-webkit-scrollbar-thumb:hover {
            background: #9fc96e;
        }

        .instructions-box {
            background: rgba(129, 180, 65, 0.12);
            border-left: 4px solid #9fc96e;
            padding: 25px;
            margin: 20px 0;
            border-radius: 6px;
            white-space: pre-line;
            font-family: 'Courier New', monospace;
            font-size: 0.95em;
            line-height: 1.6;
            color: #d4e5f0;
            box-shadow: 0 2px 6px rgba(0,0,0,0.2);
            max-height: 400px;
            overflow-y: auto;
            overflow-x: hidden;
        }

        .instructions-box::-webkit-scrollbar {
            width: 10px;
        }

        .instructions-box::-webkit-scrollbar-track {
            background: rgba(15, 45, 62, 0.5);
            border-radius: 5px;
        }

        .instructions-box::-webkit-scrollbar-thumb {
            background: #9fc96e;
            border-radius: 5px;
        }

        .instructions-box::-webkit-scrollbar-thumb:hover {
            background: #b8d48f;
        }

        .script-box {
            background: #0a1f2e;
            color: #81b441;
            border-left: 4px solid #81b441;
            padding: 25px;
            margin: 20px 0;
            border-radius: 6px;
            white-space: pre-wrap;
            font-family: 'Courier New', monospace;
            font-size: 0.9em;
            line-height: 1.5;
            overflow-x: auto;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        }

        .tool-card {
            background: #0f2d3e;
            border: 2px solid #2d5f7a;
            border-radius: 8px;
            padding: 25px;
            margin: 25px 0;
            box-shadow: 0 3px 10px rgba(0,0,0,0.3);
            transition: transform 0.2s, box-shadow 0.2s;
        }

        .tool-card:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(129, 180, 65, 0.2);
        }

        .tool-header {
            display: flex;
            align-items: center;
            margin-bottom: 15px;
            padding-bottom: 15px;
            border-bottom: 1px solid #2d5f7a;
        }

        .tool-name {
            font-size: 1.4em;
            font-weight: bold;
            color: #81b441;
            flex: 1;
        }

        .tool-type {
            background: #81b441;
            color: #0a1f2e;
            padding: 6px 14px;
            border-radius: 15px;
            font-size: 0.85em;
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .tool-description {
            color: #b8d0dd;
            margin: 15px 0;
            font-style: italic;
            line-height: 1.5;
        }

        .agent-card {
            background: linear-gradient(135deg, #0f2d3e 0%, #1a4a63 100%);
            color: white;
            border-radius: 10px;
            padding: 30px;
            margin: 30px 0;
            box-shadow: 0 4px 12px rgba(0,0,0,0.4);
            border: 2px solid #81b441;
            position: relative;
            overflow: hidden;
        }

        .agent-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 4px;
            background: linear-gradient(90deg, #81b441, #9fc96e);
        }

        .agent-name {
            font-size: 1.8em;
            font-weight: bold;
            margin-bottom: 10px;
            color: #81b441;
        }

        .agent-role {
            background: rgba(129, 180, 65, 0.2);
            border: 1px solid #81b441;
            display: inline-block;
            padding: 6px 18px;
            border-radius: 20px;
            font-size: 0.9em;
            margin-bottom: 15px;
            color: #81b441;
            font-weight: 600;
        }

        .info-table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
            background: #0f2d3e;
            border-radius: 6px;
            overflow: hidden;
        }

        .info-table th {
            background: rgba(129, 180, 65, 0.2);
            padding: 14px;
            text-align: left;
            border-bottom: 2px solid #81b441;
            font-weight: bold;
            color: #81b441;
        }

        .info-table td {
            padding: 14px;
            border-bottom: 1px solid #2d5f7a;
            color: #d4e5f0;
        }

        .info-table tr:hover {
            background: rgba(129, 180, 65, 0.05);
        }

        .badge {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 12px;
            font-size: 0.85em;
            font-weight: bold;
            margin: 2px;
        }

        .badge-success {
            background: #81b441;
            color: #0a1f2e;
        }

        .badge-info {
            background: #2d5f7a;
            color: #ffffff;
        }

        .badge-warning {
            background: #ffb84d;
            color: #0a1f2e;
        }

        .json-display {
            background: #0a1f2e;
            border: 1px solid #2d5f7a;
            border-radius: 6px;
            padding: 20px;
            margin: 15px 0;
            overflow-x: auto;
            font-family: 'Courier New', monospace;
            font-size: 0.9em;
            color: #81b441;
        }

        .property-item {
            background: rgba(129, 180, 65, 0.1);
            border-left: 3px solid #81b441;
            padding: 12px 18px;
            margin: 12px 0;
            border-radius: 4px;
        }

        .property-name {
            font-weight: bold;
            color: #81b441;
        }

        .property-value {
            color: #d4e5f0;
            margin-top: 5px;
        }

        .count-badge {
            background: #81b441;
            color: #0a1f2e;
            padding: 3px 10px;
            border-radius: 12px;
            font-size: 0.85em;
            font-weight: bold;
            margin-left: 10px;
        }

        .warning-box {
            background: rgba(255, 184, 77, 0.15);
            border-left: 4px solid #ffb84d;
            padding: 18px;
            margin: 18px 0;
            border-radius: 6px;
            color: #ffd699;
        }

        p {
            color: #d4e5f0;
            line-height: 1.6;
        }

        strong {
            color: #81b441;
        }

        code {
            background: rgba(129, 180, 65, 0.1);
            padding: 2px 6px;
            border-radius: 3px;
            color: #9fc96e;
            font-family: 'Courier New', monospace;
        }

        @media print {
            body {
                background: white;
                color: #000;
                padding: 0;
            }

            .documentation-container {
                box-shadow: none;
                max-width: 100%;
                background: white;
            }

            .sn-header {
                background: #0a1f2e;
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
            }

            h1, h2, h3, h4 {
                color: #81b441;
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
            }
        }
        \`;
    },

    /**
     * Get CSS styles for marketing mode (ServiceNow brand guidelines)
     */
    _getMarketingCSS: function() {
        return \`
        /* ServiceNow Brand Marketing Theme */
        :root {
            --sn-navy-primary: #032D42;
            --sn-navy-secondary: #05445E;
            --sn-green-vibrant: #82D35E;
            --sn-green-hover: #6CB54B;
            --sn-teal-accent: #29B6A6;
            --sn-white: #FFFFFF;
            --sn-text-dark: #1E1E1E;
            --sn-brand-gradient: linear-gradient(90deg, #82D35E 0%, #29B6A6 100%);
            --sn-font-family: 'Gilroy', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: var(--sn-font-family);
            font-size: 16px;
            line-height: 1.6;
            background-color: var(--sn-navy-primary);
            color: var(--sn-white);
            -webkit-font-smoothing: antialiased;
        }

        .sn-header {
            background: #021D2E;
            padding: 20px 40px;
            border-bottom: 3px solid var(--sn-green-vibrant);
        }

        .sn-logo {
            font-size: 1.8em;
            font-weight: bold;
            color: var(--sn-white);
            letter-spacing: 0.5px;
        }

        .sn-logo-now {
            color: var(--sn-green-vibrant);
        }

        .sn-tagline {
            color: #8fa8b8;
            font-size: 0.9em;
            margin-top: 5px;
        }

        /* Gradient Bar */
        .gradient-bar {
            height: 6px;
            width: 100%;
            background: var(--sn-brand-gradient);
        }

        /* Container */
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
        }

        .marketing-container {
            min-height: 100vh;
        }

        /* Hero Section */
        .hero-section {
            padding: 60px 0 80px;
            background-color: var(--sn-navy-primary);
            background-image: radial-gradient(circle at top right, var(--sn-navy-secondary) 0%, transparent 50%);
        }

        .hero-title {
            font-size: 2.75rem;
            font-weight: 700;
            letter-spacing: -0.01em;
            margin-bottom: 1.5rem;
            color: var(--sn-green-vibrant);
            line-height: 1.1;
        }

        .hero-description {
            font-size: 1.15rem;
            color: rgba(255, 255, 255, 0.9);
            margin-bottom: 2rem;
            max-width: 800px;
            line-height: 1.6;
        }

        .agent-role-badge {
            display: inline-block;
            padding: 12px 24px;
            background: var(--sn-navy-secondary);
            color: var(--sn-green-vibrant);
            border: 2px solid var(--sn-green-vibrant);
            border-radius: 9999px;
            font-weight: 700;
            font-size: 0.95rem;
            margin-top: 1rem;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        /* Hero Stats */
        .hero-stats {
            display: flex;
            gap: 2rem;
            margin-top: 3rem;
        }

        .stat-item {
            text-align: center;
            padding: 1.5rem 2.5rem;
            background: var(--sn-navy-secondary);
            border: 2px solid var(--sn-teal-accent);
            border-radius: 12px;
            min-width: 150px;
        }

        .stat-number {
            font-size: 3rem;
            font-weight: 700;
            color: var(--sn-green-vibrant);
            margin-bottom: 0.5rem;
        }

        .stat-label {
            font-size: 0.9rem;
            color: var(--sn-white);
            opacity: 0.9;
            text-transform: uppercase;
            letter-spacing: 1px;
            font-weight: 600;
        }

        /* Agents Showcase Section */
        .agents-showcase {
            padding: 80px 0;
            background: linear-gradient(180deg, var(--sn-navy-primary) 0%, var(--sn-navy-secondary) 100%);
        }

        .agent-details-section {
            padding: 60px 0;
            background: var(--sn-navy-primary);
        }

        .section-title {
            font-size: 2.5rem;
            font-weight: 700;
            margin-bottom: 3rem;
            text-align: center;
            color: var(--sn-white);
        }

        .section-title::after {
            content: '';
            display: block;
            width: 100px;
            height: 4px;
            background: var(--sn-brand-gradient);
            margin: 1rem auto 0;
            border-radius: 2px;
        }

        .agents-grid {
            display: flex;
            flex-direction: column;
            gap: 2rem;
            max-width: 900px;
            margin: 0 auto;
        }

        /* Marketing Agent Card */
        .marketing-agent-card {
            background: var(--sn-navy-secondary);
            border: 2px solid var(--sn-teal-accent);
            border-radius: 16px;
            padding: 2.5rem;
            transition: all 0.3s ease;
            box-shadow: 0 4px 16px rgba(0,0,0,0.3);
            width: 100%;
        }

        .marketing-agent-card:hover {
            border-color: var(--sn-green-vibrant);
            transform: translateY(-4px);
            box-shadow: 0 8px 28px rgba(130, 211, 94, 0.25);
        }

        .agent-header {
            display: flex;
            align-items: flex-start;
            gap: 1.5rem;
            margin-bottom: 2rem;
            padding-bottom: 1.5rem;
            border-bottom: 1px solid var(--sn-teal-accent);
        }

        .agent-icon-large {
            width: 70px;
            height: 70px;
            min-width: 70px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        }

        .agent-name-large {
            font-size: 1.75rem;
            font-weight: 700;
            color: var(--sn-white);
            margin-bottom: 0.75rem;
            line-height: 1.2;
        }

        .agent-role-pill {
            display: inline-block;
            padding: 6px 14px;
            background: rgba(130, 211, 94, 0.15);
            border: 1px solid var(--sn-green-vibrant);
            border-radius: 9999px;
            font-size: 0.8rem;
            color: var(--sn-green-vibrant);
            font-weight: 600;
        }

        .agent-description-marketing {
            font-size: 1.05rem;
            line-height: 1.7;
            color: rgba(255, 255, 255, 0.9);
            margin-bottom: 2rem;
        }

        /* Capabilities Section */
        .capabilities-section {
            margin-top: 2rem;
            padding-top: 2rem;
            border-top: 1px solid var(--sn-teal-accent);
        }

        .capabilities-title {
            font-size: 1.1rem;
            font-weight: 700;
            color: var(--sn-green-vibrant);
            margin-bottom: 1.25rem;
            text-transform: uppercase;
            letter-spacing: 1.5px;
        }

        .tools-list-marketing {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }

        .tool-item-marketing {
            display: flex;
            align-items: flex-start;
            gap: 1rem;
            padding: 1.25rem;
            background: #021D2E;
            border-radius: 8px;
            border: 1px solid rgba(41, 182, 166, 0.3);
            transition: all 0.2s ease;
        }

        .tool-item-marketing:hover {
            background: rgba(3, 45, 66, 0.6);
            border-color: var(--sn-green-vibrant);
            box-shadow: 0 2px 8px rgba(130, 211, 94, 0.15);
        }

        .tool-icon {
            width: 28px;
            height: 28px;
            min-width: 28px;
            border-radius: 50%;
            background: var(--sn-green-vibrant);
            color: var(--sn-navy-primary);
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            font-size: 1rem;
            flex-shrink: 0;
        }

        .tool-info {
            flex: 1;
            min-width: 0;
        }

        .tool-name-marketing {
            font-weight: 600;
            color: var(--sn-white);
            margin-bottom: 0.5rem;
            font-size: 1rem;
        }

        .tool-description-marketing {
            font-size: 0.9rem;
            color: rgba(255, 255, 255, 0.75);
            line-height: 1.5;
        }

        /* Button Styles */
        .btn {
            display: inline-block;
            padding: 12px 24px;
            font-weight: 600;
            text-decoration: none;
            border-radius: 9999px;
            transition: all 0.3s ease;
            cursor: pointer;
            border: 2px solid transparent;
        }

        .btn-primary {
            background: var(--sn-brand-gradient);
            color: var(--sn-navy-primary);
        }

        .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(130, 211, 94, 0.3);
        }

        .btn-outline {
            background-color: transparent;
            border-color: var(--sn-white);
            color: var(--sn-white);
        }

        .btn-outline:hover {
            background-color: rgba(255, 255, 255, 0.1);
        }

        /* Print Styles */
        @media print {
            body {
                background: white;
                color: #000;
            }

            .sn-header {
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
            }

            .gradient-bar {
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
            }
        }
        \`;
    },

    /**
     * Generate title section
     */
    _generateTitleSection: function(exportPackage) {
        var html = [];
        var meta = exportPackage.export_metadata;

        html.push('<h1>' + this._escapeHTML(meta.root_entity_name) + '</h1>');

        html.push('<div class="metadata">');
        html.push('    <div class="metadata-item"><span class="metadata-label">Type:</span> ' +
                  this._escapeHTML(meta.export_type) + '</div>');
        html.push('    <div class="metadata-item"><span class="metadata-label">Generated:</span> ' +
                  this._escapeHTML(meta.exported_at) + '</div>');
        html.push('    <div class="metadata-item"><span class="metadata-label">Source Instance:</span> ' +
                  this._escapeHTML(meta.source_instance) + '</div>');

        // Counts
        if (meta.counts) {
            html.push('    <div class="metadata-item"><span class="metadata-label">Components:</span>');
            if (meta.counts.agents > 0) html.push(' Agents: ' + meta.counts.agents);
            if (meta.counts.tools > 0) html.push(' | Tools: ' + meta.counts.tools);
            if (meta.counts.strategies > 0) html.push(' | Strategies: ' + meta.counts.strategies);
            html.push('    </div>');
        }

        html.push('</div>');

        return html.join('\\n');
    },

    /**
     * Generate table of contents
     */
    _generateTableOfContents: function(exportPackage, type) {
        var html = [];
        html.push('<div class="toc">');
        html.push('    <h2>Table of Contents</h2>');
        html.push('    <ul>');

        if (type === 'usecase') {
            html.push('        <li><a href="#overview">Workflow Overview</a></li>');
            if (exportPackage.strategies.length > 0) {
                html.push('        <li><a href="#strategy">Strategy</a></li>');
            }
            if (exportPackage.teams.length > 0) {
                html.push('        <li><a href="#team">Team</a></li>');
            }
        }

        if (exportPackage.agents.length > 0) {
            html.push('        <li><a href="#agents">AI Agents <span class="count-badge">' +
                      exportPackage.agents.length + '</span></a></li>');
        }

        if (exportPackage.tools.length > 0) {
            html.push('        <li><a href="#tools">Tools <span class="count-badge">' +
                      exportPackage.tools.length + '</span></a></li>');
        }

        if (exportPackage.trigger_configurations && exportPackage.trigger_configurations.length > 0) {
            html.push('        <li><a href="#triggers">Trigger Configurations</a></li>');
        }

        if (exportPackage.properties && exportPackage.properties.length > 0) {
            html.push('        <li><a href="#properties">Properties</a></li>');
        }

        html.push('    </ul>');
        html.push('</div>');

        return html.join('\\n');
    },

    /**
     * Generate usecase overview section with collapsible functionality
     */
    _generateUsecaseOverview: function(exportPackage) {
        if (exportPackage.usecases.length === 0) return '';

        var html = [];
        var usecase = exportPackage.usecases[0];

        html.push('<section id="overview" class="collapsible-section">');
        html.push('    <h2 class="section-header collapsed">Workflow Overview</h2>');
        html.push('    <div class="section-content collapsed">');

        if (usecase.description) {
            html.push('        <p><strong>Description:</strong> ' + this._escapeHTML(usecase.description) + '</p>');
        }

        if (usecase.internal_name) {
            html.push('        <p><strong>Internal Name:</strong> <code>' +
                      this._escapeHTML(usecase.internal_name) + '</code></p>');
        }

        if (usecase.execution_mode) {
            html.push('        <p><strong>Execution Mode:</strong> ' +
                      this._escapeHTML(usecase.execution_mode) + '</p>');
        }

        if (usecase.base_plan) {
            html.push('        <h3>Base Plan</h3>');
            html.push('        <div class="prompt-box">' + this._escapeHTML(usecase.base_plan) + '</div>');
        }

        html.push('    </div>');
        html.push('</section>');

        return html.join('\\n');
    },

    /**
     * Generate strategy section with collapsible functionality
     */
    _generateStrategySection: function(strategy) {
        var html = [];

        html.push('<section id="strategy" class="collapsible-section">');
        html.push('    <h2 class="section-header collapsed">Strategy</h2>');
        html.push('    <div class="section-content collapsed">');
        html.push('        <p><strong>Name:</strong> ' + this._escapeHTML(strategy.name) + '</p>');
        html.push('        <p><strong>Type:</strong> ' + this._escapeHTML(strategy.type) + '</p>');
        html.push('        <p><strong>Published:</strong> ' + (strategy.publish === 'true' ? 'Yes' : 'No') + '</p>');
        html.push('    </div>');
        html.push('</section>');

        return html.join('\\n');
    },

    /**
     * Generate team section with collapsible functionality
     */
    _generateTeamSection: function(exportPackage) {
        var html = [];
        var team = exportPackage.teams[0];

        html.push('<section id="team" class="collapsible-section">');
        html.push('    <h2 class="section-header collapsed">Team</h2>');
        html.push('    <div class="section-content collapsed">');
        html.push('        <h3>' + this._escapeHTML(team.name) + '</h3>');

        if (team.description) {
            html.push('        <p>' + this._escapeHTML(team.description) + '</p>');
        }

        html.push('        <h4>Team Members</h4>');
        html.push('        <ul>');
        for (var i = 0; i < exportPackage.team_members.length; i++) {
            var member = exportPackage.team_members[i];
            if (member.agent && member.agent.display_value) {
                html.push('            <li>' + this._escapeHTML(member.agent.display_value) + '</li>');
            }
        }
        html.push('        </ul>');
        html.push('    </div>');
        html.push('</section>');

        return html.join('\\n');
    },

    /**
     * Generate agents section with collapsible functionality (collapsed by default)
     */
    _generateAgentsSection: function(exportPackage, options) {
        var html = [];

        html.push('<section id="agents" class="collapsible-section">');
        html.push('    <h2 class="section-header collapsed">AI Agents</h2>');
        html.push('    <div class="section-content collapsed">');

        for (var i = 0; i < exportPackage.agents.length; i++) {
            var agent = exportPackage.agents[i];
            html.push(this._generateAgentCard(agent, exportPackage, options));
        }

        html.push('    </div>');
        html.push('</section>');

        return html.join('\\n');
    },

    /**
     * Generate individual agent card
     */
    _generateAgentCard: function(agent, exportPackage, options) {
        var html = [];

        html.push('<div class="agent-card">');
        html.push('    <div class="agent-name">' + this._escapeHTML(agent.name) + '</div>');

        if (agent.role) {
            html.push('    <div class="agent-role">' + this._escapeHTML(agent.role) + '</div>');
        }

        if (agent.description) {
            html.push('    <p style="margin-top: 15px;">' + this._escapeHTML(agent.description) + '</p>');
        }

        html.push('</div>');

        // Agent details table
        html.push('<table class="info-table">');
        if (agent.proficiency) {
            html.push('    <tr><th>Proficiency</th><td>' + this._escapeHTML(agent.proficiency) + '</td></tr>');
        }
        if (agent.agent_type) {
            html.push('    <tr><th>Agent Type</th><td>' + this._escapeHTML(agent.agent_type) + '</td></tr>');
        }
        if (agent.strategy && agent.strategy.display_value) {
            html.push('    <tr><th>Strategy</th><td>' + this._escapeHTML(agent.strategy.display_value) + '</td></tr>');
        }
        html.push('</table>');

        // Instructions
        if (agent.instructions) {
            html.push('<h4>Agent Instructions</h4>');
            html.push('<div class="instructions-box">' + this._escapeHTML(agent.instructions) + '</div>');
        }

        // Compiled handbook
        if (agent.compiled_handbook) {
            html.push('<h4>Compiled Handbook</h4>');
            html.push('<div class="prompt-box">' + this._escapeHTML(agent.compiled_handbook) + '</div>');
        }

        // Tools used by this agent
        var agentTools = this._getAgentTools(agent.sys_id, exportPackage);
        if (agentTools.length > 0) {
            html.push('<h4>Tools Used <span class="count-badge">' + agentTools.length + '</span></h4>');
            html.push('<ul>');
            for (var i = 0; i < agentTools.length; i++) {
                var toolMapping = agentTools[i];
                html.push('    <li><strong>' + this._escapeHTML(toolMapping.tool.display_value) + '</strong>');

                if (options.includeExecutionConfig) {
                    var badges = [];
                    if (toolMapping.max_auto_executions) {
                        badges.push('Max Auto: ' + toolMapping.max_auto_executions);
                    }
                    if (toolMapping.execution_mode) {
                        badges.push('Mode: ' + toolMapping.execution_mode);
                    }
                    if (badges.length > 0) {
                        html.push(' <span class="badge badge-info">' + badges.join(' | ') + '</span>');
                    }
                }

                html.push('    </li>');
            }
            html.push('</ul>');
        }

        return html.join('\\n');
    },

    /**
     * Get tools for an agent
     */
    _getAgentTools: function(agentSysId, exportPackage) {
        var tools = [];
        for (var i = 0; i < exportPackage.agent_tool_m2m.length; i++) {
            var mapping = exportPackage.agent_tool_m2m[i];
            if (mapping.agent && mapping.agent.sys_id === agentSysId) {
                tools.push(mapping);
            }
        }
        return tools;
    },

    /**
     * Generate tools section with collapsible functionality (collapsed by default)
     */
    _generateToolsSection: function(exportPackage, options) {
        var html = [];

        html.push('<section id="tools" class="collapsible-section">');
        html.push('    <h2 class="section-header collapsed">Tools Catalog</h2>');
        html.push('    <div class="section-content collapsed">');

        for (var i = 0; i < exportPackage.tools.length; i++) {
            var tool = exportPackage.tools[i];
            html.push(this._generateToolCard(tool, exportPackage, options));
        }

        html.push('    </div>');
        html.push('</section>');

        return html.join('\\n');
    },

    /**
     * Generate individual tool card
     */
    _generateToolCard: function(tool, exportPackage, options) {
        var html = [];

        html.push('<div class="tool-card">');
        html.push('    <div class="tool-header">');
        html.push('        <div class="tool-name">' + this._escapeHTML(tool.name) + '</div>');
        if (tool.type) {
            html.push('        <div class="tool-type">' + this._escapeHTML(tool.type) + '</div>');
        }
        html.push('    </div>');

        if (tool.description) {
            html.push('    <div class="tool-description">' + this._escapeHTML(tool.description) + '</div>');
        }

        // Active status
        if (tool.active === 'false' || tool.active === false) {
            html.push('    <div class="warning-box">⚠️ This tool is currently inactive</div>');
        }

        // Input Schema
        if (tool.input_schema) {
            html.push('    <h4>Input Schema</h4>');
            var schema = typeof tool.input_schema === 'string' ?
                         JSON.parse(tool.input_schema) : tool.input_schema;
            html.push('    <div class="json-display">' +
                      this._escapeHTML(JSON.stringify(schema, null, 2)) + '</div>');
        }

        // Target Document
        if (tool.target_document_table) {
            html.push('    <p><strong>Target Table:</strong> <code>' +
                      this._escapeHTML(tool.target_document_table) + '</code></p>');
        }

        // Script
        if (tool.script && options.includeToolScripts) {
            html.push('    <h4>Script</h4>');
            html.push('    <div class="script-box">' + this._escapeHTML(tool.script) + '</div>');
        } else if (tool.script) {
            html.push('    <p><em>Script available (not displayed in documentation)</em></p>');
        }

        html.push('</div>');

        return html.join('\\n');
    },

    /**
     * Generate triggers section with collapsible functionality (collapsed by default)
     */
    _generateTriggersSection: function(exportPackage) {
        var html = [];

        html.push('<section id="triggers" class="collapsible-section">');
        html.push('    <h2 class="section-header collapsed">Trigger Configurations</h2>');
        html.push('    <div class="section-content collapsed">');

        for (var i = 0; i < exportPackage.trigger_configurations.length; i++) {
            var trigger = exportPackage.trigger_configurations[i];
            html.push('    <div class="tool-card">');
            html.push('        <h3>' + this._escapeHTML(trigger.name) + '</h3>');

            if (trigger.description) {
                html.push('        <p>' + this._escapeHTML(trigger.description) + '</p>');
            }

            html.push('        <table class="info-table">');
            html.push('            <tr><th>Target Table</th><td>' +
                      this._escapeHTML(trigger.target_table) + '</td></tr>');

            if (trigger.active !== undefined) {
                html.push('            <tr><th>Active</th><td>' +
                          (trigger.active === 'true' ? 'Yes' : 'No') + '</td></tr>');
            }

            if (trigger.trigger_flow && trigger.trigger_flow.display_value) {
                html.push('            <tr><th>Trigger Flow</th><td>' +
                          this._escapeHTML(trigger.trigger_flow.display_value) + '</td></tr>');
            }

            html.push('        </table>');

            if (trigger.objective_template) {
                html.push('        <h4>Objective Template</h4>');
                html.push('        <div class="prompt-box">' +
                          this._escapeHTML(trigger.objective_template) + '</div>');
            }

            html.push('    </div>');
        }

        html.push('    </div>');
        html.push('</section>');

        return html.join('\\n');
    },

    /**
     * Generate properties section with collapsible functionality
     */
    _generatePropertiesSection: function(exportPackage) {
        var html = [];

        html.push('<section id="properties" class="collapsible-section">');
        html.push('    <h2 class="section-header collapsed">Properties</h2>');
        html.push('    <div class="section-content collapsed">');

        for (var i = 0; i < exportPackage.properties.length; i++) {
            var prop = exportPackage.properties[i];
            html.push('    <div class="property-item">');
            html.push('        <div class="property-name">' + this._escapeHTML(prop.name) + '</div>');
            html.push('        <div class="property-value">' + this._escapeHTML(prop.value) + '</div>');
            if (prop.target_table) {
                html.push('        <div style="font-size: 0.85em; color: #b8d0dd; margin-top: 5px;">');
                html.push('            Target: ' + this._escapeHTML(prop.target_table));
                html.push('        </div>');
            }
            html.push('    </div>');
        }

        html.push('    </div>');
        html.push('</section>');

        return html.join('\\n');
    },

    /**
     * Process agent with tools into structured data object
     * @param {Object} agent - Agent object from export package
     * @param {Object} exportPackage - Full export package
     * @param {Object} options - Processing options
     * @returns {Object} Structured agent data with tools
     */
    _processAgentWithTools: function(agent, exportPackage, options) {
        var agentData = {
            sys_id: agent.sys_id,
            name: agent.name,
            description: agent.description || '',
            role: agent.role || '',
            instructions: agent.instructions || '',
            compiled_handbook: agent.compiled_handbook || '',
            tools: []
        };

        // Get tools for this agent
        var toolMappings = this._getAgentTools(agent.sys_id, exportPackage);

        for (var i = 0; i < toolMappings.length; i++) {
            var mapping = toolMappings[i];
            if (!mapping.tool) continue;

            var tool = null;
            // Find the full tool object
            for (var j = 0; j < exportPackage.tools.length; j++) {
                if (exportPackage.tools[j].sys_id === mapping.tool.sys_id) {
                    tool = exportPackage.tools[j];
                    break;
                }
            }

            if (!tool) continue;

            var toolData = {
                sys_id: tool.sys_id,
                name: tool.name,
                description: tool.description || '',
                type: tool.type ? tool.type.display_value : '',
                input_schema: null,
                output_schema: null
            };

            // Process input schema
            if (tool.input_schema) {
                try {
                    var inputSchema = typeof tool.input_schema === 'string'
                        ? JSON.parse(tool.input_schema)
                        : tool.input_schema;
                    toolData.input_schema = this._processToolSchema(inputSchema);
                } catch (e) {
                    gs.warn('Failed to parse input schema for tool ' + tool.name + ': ' + e);
                    toolData.input_schema = tool.input_schema;
                }
            }

            // Process output schema
            if (tool.output_schema) {
                try {
                    var outputSchema = typeof tool.output_schema === 'string'
                        ? JSON.parse(tool.output_schema)
                        : tool.output_schema;
                    toolData.output_schema = this._processToolSchema(outputSchema);
                } catch (e) {
                    gs.warn('Failed to parse output schema for tool ' + tool.name + ': ' + e);
                    toolData.output_schema = tool.output_schema;
                }
            }

            // Include tool script if requested
            if (options.includeToolScripts && tool.script) {
                toolData.script = tool.script;
            }

            agentData.tools.push(toolData);
        }

        return agentData;
    },

    /**
     * Process tool schema into a consistent format
     * @param {Object|Array} schema - Tool schema (ServiceNow array or JSON Schema object)
     * @returns {Array} Array of field objects
     */
    _processToolSchema: function(schema) {
        var fields = [];

        // ServiceNow array format
        if (Array.isArray(schema)) {
            for (var i = 0; i < schema.length; i++) {
                var field = schema[i];
                fields.push({
                    name: field.name || '',
                    description: field.description || '',
                    type: field.type || 'string',
                    required: field.mandatory || false
                });
            }
        }
        // Standard JSON Schema format
        else if (schema && schema.properties) {
            var required = schema.required || [];
            for (var fieldName in schema.properties) {
                var prop = schema.properties[fieldName];
                fields.push({
                    name: fieldName,
                    description: prop.description || '',
                    type: prop.type || 'string',
                    required: required.indexOf(fieldName) !== -1
                });
            }
        }

        return fields;
    },

    /**
     * Escape HTML special characters
     */
    _escapeHTML: function(text) {
        if (!text) return '';
        return String(text)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    },

    /**
     * Save documentation as attachment
     */
    saveToAttachment: function(html, attachToRecord, fileName) {
        var sa = new GlideSysAttachment();
        var attachmentId = sa.write(attachToRecord, fileName, 'text/html', html);
        return attachmentId;
    },

    type: 'AIAgentDocumentationGenerator'
};
`,
  clientCallable: false,
  active: true
});
