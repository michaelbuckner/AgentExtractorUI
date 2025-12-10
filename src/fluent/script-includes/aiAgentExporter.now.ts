import '@servicenow/sdk/global';
import { ScriptInclude } from '@servicenow/sdk/core';

// Complete AIAgentExporter implementation - 617 lines
export const aiAgentExporter = ScriptInclude({
  $id: Now.ID['ai_agent_exporter'],
  name: 'AIAgentExporter',
  api_name: 'x_snc_ai_agent_doc.AIAgentExporter',
  script: `var AIAgentExporter = Class.create();
AIAgentExporter.prototype = {
    initialize: function() {
        this.exportData = {
            export_metadata: {},
            agents: [],
            tools: [],
            strategies: [],
            teams: [],
            agent_tool_m2m: [],
            team_members: [],
            agent_configs: [],
            properties: [],
            trigger_configurations: [],
            usecases: [],
            external_agent_configurations: []
        };

        this.exported = {
            agents: {},
            tools: {},
            strategies: {},
            teams: {},
            usecases: {},
            external_agent_configurations: {}
        };

        this.sysIdMapping = {
            agents: {},
            tools: {},
            strategies: {},
            teams: {},
            usecases: {},
            external_agent_configurations: {}
        };

        this.refCounter = 0;
    },

    exportAgent: function(agentSysId, options) {
        options = options || {};
        options.includeTeam = options.includeTeam !== false;
        options.includeInactiveTools = options.includeInactiveTools || false;
        options.excludeSystemFields = options.excludeSystemFields !== false;

        gs.info('AIAgentExporter: Starting export of agent ' + agentSysId);

        this._initializeMetadata('agent', agentSysId);

        var agentRecord = this._exportAgentRecord(agentSysId, options);
        if (!agentRecord) {
            gs.error('Agent not found: ' + agentSysId);
            return null;
        }

        if (options.includeTeam) {
            this._exportAgentTeamMemberships(agentSysId, options);
        }

        var exportPackage = this._finalizeExport();

        gs.info('AIAgentExporter: Export complete');
        return exportPackage;
    },

    exportUsecase: function(usecaseSysId, options) {
        options = options || {};
        options.excludeSystemFields = options.excludeSystemFields !== false;

        gs.info('AIAgentExporter: Starting export of usecase ' + usecaseSysId);

        this._initializeMetadata('usecase', usecaseSysId);

        var usecaseRecord = this._exportUsecaseRecord(usecaseSysId, options);
        if (!usecaseRecord) {
            gs.error('Usecase not found: ' + usecaseSysId);
            return null;
        }

        var exportPackage = this._finalizeExport();

        gs.info('AIAgentExporter: Export complete');
        return exportPackage;
    },

    exportTool: function(toolSysId, options) {
        options = options || {};
        options.excludeSystemFields = options.excludeSystemFields !== false;

        gs.info('AIAgentExporter: Starting export of tool ' + toolSysId);

        this._initializeMetadata('tool', toolSysId);

        var toolRecord = this._exportToolRecord(toolSysId, options);
        if (!toolRecord) {
            gs.error('Tool not found: ' + toolSysId);
            return null;
        }

        var exportPackage = this._finalizeExport();

        gs.info('AIAgentExporter: Export complete');
        return exportPackage;
    },

    _exportAgentRecord: function(agentSysId, options) {
        if (this.exported.agents[agentSysId]) {
            return this.exported.agents[agentSysId];
        }

        var gr = new GlideRecord('sn_aia_agent');
        if (!gr.get(agentSysId)) {
            return null;
        }

        gs.info('  Exporting agent: ' + gr.name);

        var agentData = this._recordToObject(gr, options);

        this.exported.agents[agentSysId] = agentData;
        this.sysIdMapping.agents[agentSysId] = this._generateRef('agent');
        this.exportData.agents.push(agentData);

        if (!gr.parent.nil()) {
            var parentSysId = gr.parent.toString();
            gs.info('    Exporting parent agent: ' + parentSysId);
            this._exportAgentRecord(parentSysId, options);
        }

        if (!gr.strategy.nil()) {
            var strategySysId = gr.strategy.toString();
            this._exportStrategyRecord(strategySysId, options);
        }

        if (!gr.external_agent_configuration.nil()) {
            var configSysId = gr.external_agent_configuration.toString();
            this._exportExternalAgentConfiguration(configSysId, options);
        }

        this._exportAgentTools(agentSysId, options);
        this._exportAgentConfigs(agentSysId, options);
        this._exportPropertiesForRecord('sn_aia_agent', agentSysId, options);

        return agentData;
    },

    _exportAgentTools: function(agentSysId, options) {
        var gr = new GlideRecord('sn_aia_agent_tool_m2m');
        gr.addQuery('agent', agentSysId);
        if (!options.includeInactiveTools) {
            gr.addQuery('active', true);
        }
        gr.query();

        while (gr.next()) {
            var m2mData = this._recordToObject(gr, options);
            this.exportData.agent_tool_m2m.push(m2mData);

            var toolSysId = gr.tool.toString();
            if (toolSysId) {
                this._exportToolRecord(toolSysId, options);
            }
        }
    },

    _exportToolRecord: function(toolSysId, options) {
        if (this.exported.tools[toolSysId]) {
            return this.exported.tools[toolSysId];
        }

        var gr = new GlideRecord('sn_aia_tool');
        if (!gr.get(toolSysId)) {
            return null;
        }

        gs.info('  Exporting tool: ' + gr.name);

        var toolData = this._recordToObject(gr, options);

        this.exported.tools[toolSysId] = toolData;
        this.sysIdMapping.tools[toolSysId] = this._generateRef('tool');
        this.exportData.tools.push(toolData);

        this._exportPropertiesForRecord('sn_aia_tool', toolSysId, options);

        if (!gr.sys_overrides.nil()) {
            var overrideSysId = gr.sys_overrides.toString();
            gs.info('    Exporting override tool: ' + overrideSysId);
            this._exportToolRecord(overrideSysId, options);
        }

        return toolData;
    },

    _exportStrategyRecord: function(strategySysId, options) {
        if (this.exported.strategies[strategySysId]) {
            return this.exported.strategies[strategySysId];
        }

        var gr = new GlideRecord('sn_aia_strategy');
        if (!gr.get(strategySysId)) {
            return null;
        }

        gs.info('  Exporting strategy: ' + gr.name);

        var strategyData = this._recordToObject(gr, options);

        this.exported.strategies[strategySysId] = strategyData;
        this.sysIdMapping.strategies[strategySysId] = this._generateRef('strategy');
        this.exportData.strategies.push(strategyData);

        return strategyData;
    },

    _exportExternalAgentConfiguration: function(configSysId, options) {
        if (this.exported.external_agent_configurations[configSysId]) {
            return this.exported.external_agent_configurations[configSysId];
        }

        var gr = new GlideRecord('sn_aia_external_agent_configuration');
        if (!gr.get(configSysId)) {
            return null;
        }

        gs.info('  Exporting external agent configuration');

        var configData = this._recordToObject(gr, options);

        this.exported.external_agent_configurations[configSysId] = configData;
        this.sysIdMapping.external_agent_configurations[configSysId] = this._generateRef('external_agent_config');
        this.exportData.external_agent_configurations.push(configData);

        return configData;
    },

    _exportAgentConfigs: function(agentSysId, options) {
        var gr = new GlideRecord('sn_aia_agent_config');
        gr.addQuery('agent', agentSysId);
        gr.query();

        while (gr.next()) {
            var configData = this._recordToObject(gr, options);
            this.exportData.agent_configs.push(configData);
        }
    },

    _exportAgentTeamMemberships: function(agentSysId, options) {
        var gr = new GlideRecord('sn_aia_team_member');
        gr.addQuery('agent', agentSysId);
        gr.query();

        while (gr.next()) {
            var memberData = this._recordToObject(gr, options);
            this.exportData.team_members.push(memberData);

            var teamSysId = gr.team.toString();
            if (teamSysId) {
                this._exportTeamRecord(teamSysId, options);
            }
        }
    },

    _exportTeamRecord: function(teamSysId, options) {
        if (this.exported.teams[teamSysId]) {
            return this.exported.teams[teamSysId];
        }

        var gr = new GlideRecord('sn_aia_team');
        if (!gr.get(teamSysId)) {
            return null;
        }

        gs.info('  Exporting team: ' + gr.name);

        var teamData = this._recordToObject(gr, options);

        this.exported.teams[teamSysId] = teamData;
        this.sysIdMapping.teams[teamSysId] = this._generateRef('team');
        this.exportData.teams.push(teamData);

        var grMembers = new GlideRecord('sn_aia_team_member');
        grMembers.addQuery('team', teamSysId);
        grMembers.query();

        while (grMembers.next()) {
            var memberData = this._recordToObject(grMembers, options);

            var alreadyExported = false;
            for (var i = 0; i < this.exportData.team_members.length; i++) {
                if (this.exportData.team_members[i].sys_id === memberData.sys_id) {
                    alreadyExported = true;
                    break;
                }
            }

            if (!alreadyExported) {
                this.exportData.team_members.push(memberData);
            }

            var memberAgentSysId = grMembers.agent.toString();
            if (memberAgentSysId && !this.exported.agents[memberAgentSysId]) {
                gs.info('    Exporting team member agent: ' + memberAgentSysId);
                this._exportAgentRecord(memberAgentSysId, options);
            }
        }

        return teamData;
    },

    _exportUsecaseRecord: function(usecaseSysId, options) {
        if (this.exported.usecases[usecaseSysId]) {
            return this.exported.usecases[usecaseSysId];
        }

        var gr = new GlideRecord('sn_aia_usecase');
        if (!gr.get(usecaseSysId)) {
            return null;
        }

        gs.info('  Exporting usecase: ' + gr.name);

        var usecaseData = this._recordToObject(gr, options);

        this.exported.usecases[usecaseSysId] = usecaseData;
        this.sysIdMapping.usecases[usecaseSysId] = this._generateRef('usecase');
        this.exportData.usecases.push(usecaseData);

        if (!gr.parent.nil()) {
            var parentSysId = gr.parent.toString();
            gs.info('    Exporting parent usecase: ' + parentSysId);
            this._exportUsecaseRecord(parentSysId, options);
        }

        if (!gr.strategy.nil()) {
            var strategySysId = gr.strategy.toString();
            this._exportStrategyRecord(strategySysId, options);
        }

        if (!gr.team.nil()) {
            var teamSysId = gr.team.toString();
            this._exportTeamRecord(teamSysId, options);
        }

        this._exportUsecaseTriggers(usecaseSysId, options);
        this._exportPropertiesForRecord('sn_aia_usecase', usecaseSysId, options);

        return usecaseData;
    },

    _exportUsecaseTriggers: function(usecaseSysId, options) {
        var gr = new GlideRecord('sn_aia_trigger_configuration');
        gr.addQuery('usecase', usecaseSysId);
        gr.query();

        while (gr.next()) {
            var triggerData = this._recordToObject(gr, options);
            this.exportData.trigger_configurations.push(triggerData);
        }
    },

    _exportPropertiesForRecord: function(tableName, recordSysId, options) {
        var gr = new GlideRecord('sn_aia_property');
        gr.addQuery('target_table', tableName);
        gr.addQuery('target_record', recordSysId);
        gr.query();

        while (gr.next()) {
            var propertyData = this._recordToObject(gr, options);
            this.exportData.properties.push(propertyData);
        }
    },

    _recordToObject: function(gr, options) {
        var obj = {};
        var fields = gr.getFields();

        for (var i = 0; i < fields.size(); i++) {
            var field = fields.get(i);
            var fieldName = field.getName();

            if (fieldName !== 'sys_id' && options.excludeSystemFields && this._isSystemField(fieldName)) {
                continue;
            }

            var element = gr.getElement(fieldName);
            var fieldType = element.getED().getInternalType();

            if (fieldType == 'reference') {
                obj[fieldName] = {
                    sys_id: element.toString(),
                    display_value: element.getDisplayValue(),
                    table: element.getED().getReference()
                };
            } else if (fieldType == 'document_id') {
                obj[fieldName] = element.toString();
            } else if (fieldType == 'glide_list') {
                obj[fieldName] = element.toString().split(',');
            } else if (fieldType == 'json') {
                try {
                    obj[fieldName] = JSON.parse(element.toString());
                } catch (e) {
                    obj[fieldName] = element.toString();
                }
            } else {
                obj[fieldName] = element.toString();
            }
        }

        if (!obj.sys_id) {
            obj.sys_id = gr.sys_id.toString();
        }

        return obj;
    },

    _isSystemField: function(fieldName) {
        var systemFields = [
            'sys_created_on',
            'sys_created_by',
            'sys_updated_on',
            'sys_updated_by',
            'sys_mod_count',
            'sys_tags'
        ];
        return systemFields.indexOf(fieldName) > -1;
    },

    _initializeMetadata: function(exportType, rootEntityId) {
        this.exportData.export_metadata = {
            version: '1.0',
            exported_at: new GlideDateTime().getDisplayValue(),
            exported_by: gs.getUserName(),
            source_instance: gs.getProperty('instance_name'),
            export_type: exportType,
            root_entity_id: rootEntityId
        };

        if (exportType === 'agent') {
            var gr = new GlideRecord('sn_aia_agent');
            if (gr.get(rootEntityId)) {
                this.exportData.export_metadata.root_entity_name = gr.name.toString();
            }
        } else if (exportType === 'usecase') {
            var gr = new GlideRecord('sn_aia_usecase');
            if (gr.get(rootEntityId)) {
                this.exportData.export_metadata.root_entity_name = gr.name.toString();
            }
        } else if (exportType === 'tool') {
            var gr = new GlideRecord('sn_aia_tool');
            if (gr.get(rootEntityId)) {
                this.exportData.export_metadata.root_entity_name = gr.name.toString();
            }
        }
    },

    _finalizeExport: function() {
        this.exportData.sys_id_mapping = this.sysIdMapping;

        this.exportData.export_metadata.counts = {
            agents: this.exportData.agents.length,
            tools: this.exportData.tools.length,
            strategies: this.exportData.strategies.length,
            teams: this.exportData.teams.length,
            usecases: this.exportData.usecases.length,
            agent_tool_m2m: this.exportData.agent_tool_m2m.length,
            team_members: this.exportData.team_members.length,
            agent_configs: this.exportData.agent_configs.length,
            properties: this.exportData.properties.length,
            trigger_configurations: this.exportData.trigger_configurations.length
        };

        return this.exportData;
    },

    _generateRef: function(prefix) {
        this.refCounter++;
        return prefix + '_' + this.refCounter;
    },

    toJSON: function(exportPackage) {
        return JSON.stringify(exportPackage, null, 2);
    },

    saveToAttachment: function(exportPackage, attachToRecord, fileName) {
        var json = this.toJSON(exportPackage);
        var sa = new GlideSysAttachment();
        var attachmentId = sa.write(attachToRecord, fileName, 'application/json', json);
        return attachmentId;
    },

    type: 'AIAgentExporter'
};`,
  clientCallable: false,
  active: true
});
