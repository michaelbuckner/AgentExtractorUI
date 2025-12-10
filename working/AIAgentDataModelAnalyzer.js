var AIAgentDataModelAnalyzer = Class.create();
AIAgentDataModelAnalyzer.prototype = {
    initialize: function() {
        this.agentTables = [
            'sn_aia_usecase',           // Agentic workflows
            'sn_aia_agent',             // AI Agents
            'sn_aia_tool',              // Tools
            'sn_aia_strategy',          // Strategies
            'sn_aia_team',              // Teams
            'sn_aia_team_member',       // Team members
            'sn_aia_agent_tool_m2m',    // Agent Tools (many-to-many)
            'sn_aia_trigger_configuration', // AIA Trigger Configurations
            'sn_aia_execution_task',    // Execution Tasks
            'sn_aia_message',           // Messages
            'sn_aia_tools_execution',   // Tools Executions
            'sn_aia_execution_plan',    // Execution Plans
            'sn_aia_agent_config',      // AI Agent configs
            'sn_aia_property',          // Agent properties
            'sn_aia_gen_ai_m2m',        // Gen AI Metadata M2M
            'sn_aia_report_metric'      // Report metrics
        ];

        this.tableMetadata = {};
        this.relationships = {};
    },

    /**
     * Main method to analyze all AI agent tables
     * @returns {Object} Complete data model analysis
     */
    analyzeDataModel: function() {
        gs.info('AIAgentDataModelAnalyzer: Starting analysis of AI Agent tables...');

        // Step 1: Get metadata for all tables
        for (var i = 0; i < this.agentTables.length; i++) {
            var tableName = this.agentTables[i];
            this.tableMetadata[tableName] = this._getTableMetadata(tableName);
        }

        // Step 2: Discover relationships between tables
        this._discoverRelationships();

        // Step 3: Build complete data model
        var dataModel = this._buildDataModel();

        gs.info('AIAgentDataModelAnalyzer: Analysis complete');
        return dataModel;
    },

    /**
     * Get comprehensive metadata for a single table
     * @param {String} tableName - Name of the table to analyze
     * @returns {Object} Table metadata including fields, references, and properties
     */
    _getTableMetadata: function(tableName) {
        var metadata = {
            tableName: tableName,
            label: this._getTableLabel(tableName),
            fields: [],
            referenceFields: [],
            incomingReferences: [],
            extendedFrom: null,
            extensions: []
        };

        // Check if table exists
        if (!this._tableExists(tableName)) {
            gs.warn('Table does not exist: ' + tableName);
            metadata.exists = false;
            return metadata;
        }
        metadata.exists = true;

        // Get table hierarchy
        var tableUtils = new TableUtils(tableName);
        metadata.extendedFrom = tableUtils.getAbsoluteBase();

        // Get all fields from sys_dictionary
        var grDict = new GlideRecord('sys_dictionary');
        grDict.addQuery('name', tableName);
        grDict.orderBy('column_label');
        grDict.query();

        while (grDict.next()) {
            var fieldInfo = {
                name: grDict.element.toString(),
                label: grDict.column_label.toString(),
                type: grDict.internal_type.toString(),
                mandatory: grDict.mandatory == true,
                readOnly: grDict.read_only == true,
                maxLength: grDict.max_length.toString()
            };

            // If it's a reference field, capture what it references
            if (grDict.internal_type == 'reference') {
                fieldInfo.referenceTo = grDict.reference.toString();
                metadata.referenceFields.push({
                    field: fieldInfo.name,
                    label: fieldInfo.label,
                    referenceTo: fieldInfo.referenceTo
                });
            }

            // If it's a document_id type, capture details
            if (grDict.internal_type == 'document_id') {
                fieldInfo.documentIdDetails = {
                    reference: grDict.reference.toString()
                };
            }

            metadata.fields.push(fieldInfo);
        }

        return metadata;
    },

    /**
     * Discover all relationships between AI agent tables
     */
    _discoverRelationships: function() {
        gs.info('Discovering relationships between tables...');

        for (var tableName in this.tableMetadata) {
            if (!this.tableMetadata[tableName].exists) continue;

            var metadata = this.tableMetadata[tableName];

            // For each reference field, establish relationship
            for (var i = 0; i < metadata.referenceFields.length; i++) {
                var ref = metadata.referenceFields[i];
                var targetTable = ref.referenceTo;

                // Record the relationship
                if (!this.relationships[tableName]) {
                    this.relationships[tableName] = {
                        referencesTo: [],
                        referencedBy: []
                    };
                }

                this.relationships[tableName].referencesTo.push({
                    field: ref.field,
                    targetTable: targetTable,
                    relationship: 'many-to-one'
                });

                // Record reverse relationship
                if (this._isAgentTable(targetTable)) {
                    if (!this.relationships[targetTable]) {
                        this.relationships[targetTable] = {
                            referencesTo: [],
                            referencedBy: []
                        };
                    }

                    this.relationships[targetTable].referencedBy.push({
                        sourceTable: tableName,
                        field: ref.field,
                        relationship: 'one-to-many'
                    });
                }
            }
        }
    },

    /**
     * Build a comprehensive data model structure
     * @returns {Object} Complete data model with all relationships
     */
    _buildDataModel: function() {
        var dataModel = {
            metadata: {
                analyzedDate: new GlideDateTime().getDisplayValue(),
                tableCount: this.agentTables.length,
                totalFields: 0
            },
            tables: {},
            relationships: this.relationships,
            manyToManyTables: [],
            configurationTables: [],
            runtimeTables: []
        };

        // Categorize tables
        for (var i = 0; i < this.agentTables.length; i++) {
            var tableName = this.agentTables[i];
            var metadata = this.tableMetadata[tableName];

            if (!metadata.exists) continue;

            dataModel.tables[tableName] = metadata;
            dataModel.metadata.totalFields += metadata.fields.length;

            // Categorize table type
            if (tableName.indexOf('_m2m') > -1) {
                dataModel.manyToManyTables.push(tableName);
            } else if (tableName.indexOf('execution') > -1 ||
                       tableName.indexOf('message') > -1 ||
                       tableName.indexOf('metric') > -1) {
                dataModel.runtimeTables.push(tableName);
            } else {
                dataModel.configurationTables.push(tableName);
            }
        }

        return dataModel;
    },

    /**
     * Export data model as formatted text
     * @returns {String} Human-readable data model documentation
     */
    exportAsText: function() {
        var dataModel = this.analyzeDataModel();
        var output = [];

        output.push('=====================================');
        output.push('AI AGENT DATA MODEL ANALYSIS');
        output.push('=====================================');
        output.push('Generated: ' + dataModel.metadata.analyzedDate);
        output.push('Total Tables: ' + dataModel.metadata.tableCount);
        output.push('Total Fields: ' + dataModel.metadata.totalFields);
        output.push('');

        output.push('CONFIGURATION TABLES (Core Agent Setup):');
        output.push('----------------------------------------');
        for (var i = 0; i < dataModel.configurationTables.length; i++) {
            var tableName = dataModel.configurationTables[i];
            this._appendTableDetails(output, tableName, dataModel.tables[tableName]);
        }

        output.push('');
        output.push('MANY-TO-MANY RELATIONSHIP TABLES:');
        output.push('----------------------------------------');
        for (var i = 0; i < dataModel.manyToManyTables.length; i++) {
            var tableName = dataModel.manyToManyTables[i];
            this._appendTableDetails(output, tableName, dataModel.tables[tableName]);
        }

        output.push('');
        output.push('RUNTIME/EXECUTION TABLES (Generated During Agent Execution):');
        output.push('----------------------------------------');
        for (var i = 0; i < dataModel.runtimeTables.length; i++) {
            var tableName = dataModel.runtimeTables[i];
            this._appendTableDetails(output, tableName, dataModel.tables[tableName]);
        }

        output.push('');
        output.push('RELATIONSHIP SUMMARY:');
        output.push('=====================================');
        for (var tableName in dataModel.relationships) {
            output.push('');
            output.push('[' + tableName + ']');

            var rels = dataModel.relationships[tableName];
            if (rels.referencesTo.length > 0) {
                output.push('  References To:');
                for (var i = 0; i < rels.referencesTo.length; i++) {
                    var ref = rels.referencesTo[i];
                    output.push('    - ' + ref.field + ' -> ' + ref.targetTable + ' (' + ref.relationship + ')');
                }
            }

            if (rels.referencedBy.length > 0) {
                output.push('  Referenced By:');
                for (var i = 0; i < rels.referencedBy.length; i++) {
                    var ref = rels.referencedBy[i];
                    output.push('    - ' + ref.sourceTable + '.' + ref.field + ' (' + ref.relationship + ')');
                }
            }
        }

        return output.join('\n');
    },

    /**
     * Export data model as JSON
     * @returns {String} JSON representation of data model
     */
    exportAsJSON: function() {
        var dataModel = this.analyzeDataModel();
        return JSON.stringify(dataModel, null, 2);
    },

    /**
     * Helper method to append table details to output
     */
    _appendTableDetails: function(output, tableName, metadata) {
        output.push('');
        output.push('Table: ' + tableName);
        output.push('  Label: ' + metadata.label);
        output.push('  Fields: ' + metadata.fields.length);

        if (metadata.referenceFields.length > 0) {
            output.push('  Reference Fields:');
            for (var i = 0; i < metadata.referenceFields.length; i++) {
                var ref = metadata.referenceFields[i];
                output.push('    - ' + ref.field + ' (' + ref.label + ') -> ' + ref.referenceTo);
            }
        }

        output.push('  All Fields:');
        for (var i = 0; i < metadata.fields.length; i++) {
            var field = metadata.fields[i];
            var fieldDesc = '    - ' + field.name + ' (' + field.type + ')';
            if (field.mandatory) fieldDesc += ' [MANDATORY]';
            if (field.type == 'reference') fieldDesc += ' -> ' + field.referenceTo;
            output.push(fieldDesc);
        }
    },

    /**
     * Check if a table exists in the instance
     */
    _tableExists: function(tableName) {
        var gr = new GlideRecord('sys_db_object');
        gr.addQuery('name', tableName);
        gr.query();
        return gr.hasNext();
    },

    /**
     * Get the label for a table
     */
    _getTableLabel: function(tableName) {
        var gr = new GlideRecord('sys_db_object');
        gr.addQuery('name', tableName);
        gr.query();
        if (gr.next()) {
            return gr.label.toString();
        }
        return tableName;
    },

    /**
     * Check if a table is in the AI agent table list
     */
    _isAgentTable: function(tableName) {
        return this.agentTables.indexOf(tableName) > -1;
    },

    /**
     * Get a hierarchical view of the data model for export purposes
     * This identifies the root configuration objects and their dependencies
     */
    getExportHierarchy: function() {
        var dataModel = this.analyzeDataModel();
        var hierarchy = {
            rootEntities: [],
            dependencyGraph: {}
        };

        // Root entities are configuration tables that are not heavily referenced by other config tables
        // These would be: sn_aia_agent, sn_aia_usecase, sn_aia_tool, sn_aia_strategy, sn_aia_team
        var rootCandidates = ['sn_aia_agent', 'sn_aia_usecase', 'sn_aia_tool', 'sn_aia_strategy', 'sn_aia_team'];

        for (var i = 0; i < rootCandidates.length; i++) {
            var tableName = rootCandidates[i];
            if (dataModel.tables[tableName] && dataModel.tables[tableName].exists) {
                hierarchy.rootEntities.push(tableName);
                hierarchy.dependencyGraph[tableName] = this._buildDependencyTree(tableName, dataModel);
            }
        }

        return hierarchy;
    },

    /**
     * Build a dependency tree for a given table
     */
    _buildDependencyTree: function(tableName, dataModel) {
        var dependencies = {
            directReferences: [],
            m2mRelationships: [],
            childRecords: []
        };

        var rels = this.relationships[tableName];
        if (!rels) return dependencies;

        // Tables that reference this table
        for (var i = 0; i < rels.referencedBy.length; i++) {
            var ref = rels.referencedBy[i];
            var sourceTable = ref.sourceTable;

            // Check if it's a many-to-many table
            if (sourceTable.indexOf('_m2m') > -1) {
                dependencies.m2mRelationships.push({
                    table: sourceTable,
                    field: ref.field
                });
            } else if (this._isAgentTable(sourceTable)) {
                dependencies.childRecords.push({
                    table: sourceTable,
                    field: ref.field
                });
            }
        }

        // Tables that this table references
        for (var i = 0; i < rels.referencesTo.length; i++) {
            var ref = rels.referencesTo[i];
            if (this._isAgentTable(ref.targetTable)) {
                dependencies.directReferences.push({
                    field: ref.field,
                    table: ref.targetTable
                });
            }
        }

        return dependencies;
    },

    type: 'AIAgentDataModelAnalyzer'
};
