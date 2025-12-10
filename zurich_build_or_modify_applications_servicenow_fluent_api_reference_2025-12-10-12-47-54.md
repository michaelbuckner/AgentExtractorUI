

servicenow  
Zurich Build or modify applications

# Zurich Build or modify applications

Last updated: December 10, 2025

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement  
ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



Zurich Build or modify applications

Some examples and graphics depicted herein are provided for illustration only. No real association or connection to ServiceNow products or services is intended or should be inferred.

This PDF was created from content on docs.servicenow.com. The web site is updated frequently. For the most current ServiceNow product documentation, go to docs.servicenow.com.

**Company Headquarters**  
2225 Lawson Lane  
Santa Clara, CA 95054  
United States  
(408)501-8550

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement  
ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---


Zurich Build or modify applications

# ServiceNow Fluent API reference

Use ServiceNow Fluent APIs to define the metadata that makes up scoped applications in source code with the ServiceNow IDE or ServiceNow SDK.

The ServiceNow Fluent API reference includes details about the APIs and examples. For additional examples of the ServiceNow Fluent APIs in use, see the [ServiceNow SDK examples])(https://github.com/ServiceNow/sdk-examples) GitHub repository.

* Access Control List API - ServiceNow Fluent
  
  The Access Control List API defines access control lists `[sys_security_acl]` that secure parts of an application.

* Application Menu API - ServiceNow Fluent
  
  The Application Menu API defines menus in the application navigator `[sys_app_application]`.

* Automated Test Framework Test API - ServiceNow Fluent
  
  The Automated Test Framework Test API defines automated tests `[sys_atf_test]` that you can run to confirm that your instance works after making a change.

* Business Rule API - ServiceNow Fluent
  
  The Business Rule API defines server-side scripts `[sys_script]` that run when a record is displayed, inserted, updated, or deleted, or when a table is queried.

* Client Script API - ServiceNow Fluent
  
  The Client Script API defines client-side scripts `[sys_script_client]` that run JavaScript on the client (web browser) when client-based events occur, such as when a form loads, after form submission, or when a field changes value.

* Cross-Scope Privilege API - ServiceNow Fluent
  
  The Cross-Scope Privilege API defines cross-scope privileges `[sys_scope_privilege]` for runtime access tracking.



---



Zurich Build or modify applications

* List API - ServiceNow Fluent  
  The List API defines list views [`sys_ui_list`] for tables.

* Property API - ServiceNow Fluent  
  The Property API defines system properties [`sys_properties`] that control instance behavior.

* Record API - ServiceNow Fluent  
  The Record API defines records in any table. Use the Record API to define application metadata that doesn't have a dedicated ServiceNow Fluent API.

* Role API - ServiceNow Fluent  
  The Role API defines roles [`sys_user_role`] that grant specific permissions to users of an application.

* Script Action API - ServiceNow Fluent  
  The Script Action API defines script actions [`sysevent_script_action`] that run when an event occurs.

* Script Include API - ServiceNow Fluent  
  The Script Include API defines script includes [`sys_script_include`] that store JavaScript functions and classes for use by server-side scripts.

* Scripted REST API - ServiceNow Fluent  
  The Scripted REST API defines the endpoints, query parameters, and headers for a scripted REST service [`sys_ws_definition`].

* Service Portal API - ServiceNow Fluent  
  The Service Portal API defines custom widgets [`sp_widget`] for portal pages.

* Table API - ServiceNow Fluent  
  The Table API defines tables [`sys_db_object`] to store data in a scoped application.



---



Zurich Build or modify applications

* UI Action API - ServiceNow Fluent  
  The UI Action API defines custom user interface (UI) actions `sys_ui_action`, such as buttons, links, and context menu items on forms and lists.

* UI Page API - ServiceNow Fluent  
  The UI Page API defines custom user interface (UI) pages `sys_ui_page` that display forms, dialogs, lists, and other UI components.

Related concepts

* [ServiceNow Fluent])(https://www.servicenow.com/docs/bundle/zurich-application-development/page/build/servicenow-sdk/concept/servicenow-fluent.html)

# Access Control List API - ServiceNow Fluent

The Access Control List API defines access control lists `sys_security_acl` that secure parts of an application.

For general information about access control lists (ACLs), see [Access Control List Rules])(https://www.servicenow.com/docs/csh?topicname=access-control-rules&version=zurich&pubname=zurich-platform-security).

Related concepts

* [ServiceNow Fluent])(https://www.servicenow.com/docs/bundle/zurich-application-development/page/build/servicenow-sdk/concept/servicenow-fluent.html)

## ACL object

Configure a custom ACL rule `sys_security_acl` to secure access to new objects or to change the default security behavior.

ACLs must include one or more roles, a security attribute, a condition, or a script.

### Properties

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>$id</td>
<td>String or Number</td>
<td>Required. A unique ID for the metadata object. When you build the application, this ID is hashed into a unique sys_id.</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>Format: <code>Now.ID['String' or Number]</code></td>
</tr>
<tr>
<td>operation</td>
<td>String</td>
<td>
Required. The operation that this ACL rule secures. An ACL rule can only secure one operation. To secure multiple operations, create a separate ACL rule for each.

The operation must be <code>execute</code> if the type property is <code>client_callable_flow_object</code>, <code>client_callable_script_include</code>, <code>graphql</code>, <code>processor</code>, or <code>rest_endpoint</code>.

Valid values:

* <code>execute</code>: Allow users to execute scripts on a record or UI page.
* <code>create</code>: Allow users to insert new records (rows) into a table.
* <code>read</code>: Allow users to display records from a table.
* <code>write</code>: Allow users to update records in a table.
* <code>delete</code>: Allow users to remove records from a table or drop a table.
* <code>conditional_table_query_range</code>: Enables users to give partial ACL-access based on read ACLs. Created for the tables that have the read ACLs without Data condition and script.
* <code>data_fabric</code>: Enable users to allow Data Fabric connectors to access data on a particular table.
* <code>query_match</code>: Enables users to submit match queries (such as "is", "is not", and "is empty").
</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
* `query_range`: Enables users to submit range queries (such as "starts with", "ends with", and "contains") and sorting is unrestricted.<br>
* `edit_task_relations`: Allow users to extend the Task [task] table.<br>
* `edit_ci_relations`: Allow users to extend the Configuration Item [cmdb_ci] table.<br>
* `save_as_template`: Allow users to save a record as a template.<br>
* `add_to_list`: Allow users from viewing or personalizing specific columns in the list mechanic. Conditions and scripts aren't supported.<br>
* `report_on`: Allow users to report on tables.<br>
* `list_edit`: Allow users to update records (rows) from a list.<br>
* `report_view`: Allow users to report on field ACLs.<br>
* `personalize_choices`: Allow users to configure the table or field.
</td>
</tr>
<tr>
<td>type</td>
<td>String</td>
<td>
Required. The type of object that this ACL rule secures. The type determines which operations are available.<br><br>
After creating an ACL rule, if you want to change the type, you must delete the ACL and create a new one with the correct type.<br><br>
Valid values:
</td>
</tr>
</tbody>
</table>



---



Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
* record  
* rest_endpoint  
* ui_page  
* processor  
* graphql  
* pd_action  
* ux_data_broker  
* ux_page  
* ux_route  
* client_callable_flow_object  
* client_callable_script_include  

Default: record
</td>
</tr>
<tr>
<td>active</td>
<td>Boolean</td>
<td>
Flag that indicates whether the ACL rule is enforced.  
Valid values:  
* true: The ACL rule is enforced.  
* false: The ACL rule isn't enforced.  

Default: true
</td>
</tr>
<tr>
<td>adminOverrides</td>
<td>Boolean</td>
<td>
Flag that indicates whether users with the admin role automatically pass the permissions check for this ACL rule.  
Valid values:  
* true: Administrators automatically pass the permissions check.
</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
If true, admin users pass the permissions check regardless of what script or role restrictions apply. However, the nobody role, which only ServiceNow personnel can assign, takes precedence over the admin override option. If an ACL is assigned the nobody role, admin users cannot access the resource even when admin_overrides is true. For more information, see <a href="#">Base system roles</a>.

* false: Administrators must meet the permissions defined in this ACL rule to gain access to the secured object. Use the condition or script properties to create a permissions check that administrators must pass.

Default: true
</td>
</tr>
<tr>
<td>script</td>
<td>Script</td>
<td>
A custom script that defines the permissions required to access the object. This property supports a function from a JavaScript module, a reference to another file in the application that contains a script, or inline JavaScript.

ACLs must include one or more roles, a security attribute, a condition, or a script.

> **Note:** If the type property is `graphql`, scripts aren't supported.

The script can use the values of the `current` and `previous` global variables and system properties. The script must generate a true or false response in one of two ways:

* return an `answer` variable set to a value of true or false
</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
* evaluate to true or false

In either case, users only gain access to the object when the script evaluates to true and the user meets any conditions the ACL rule has. Both the conditions and the script must evaluate to true for a user to access the object.

> **Note:** If the evaluated item is in a related list, <code>current</code> points to the item the related list is on, not to the current item the ACL is for. However, If the item you are evaluating the ACL for is not in a related list, <code>current</code> points to the actual item.

Format:

* For functions, use the name of a function, function expression, or default function exported from a JavaScript module and import it into the <code>.now.ts</code> file. For information about JavaScript modules, see [JavaScript modules and third-party libraries])(https://www.servicenow.com/docs/bundle/zurich-application-development/page/build/servicenow-sdk/concept/javascript-modules-third-party-libraries.html).

* To use text content from another file, refer to a file in the application using the following format:  
  <code>Now.include('path/to/file')</code>.

* To provide an inline script, use string literals or template literals for multiple lines of code: <code>'Script'</code> or <code>`Script`</code>.
</td>
</tr>
<tr>
<td>description</td>
<td>String</td>
<td>A description of the object or permissions this ACL rule secures.</td>
</tr>
<tr>
<td>localOrExisting</td>
<td>String</td>
<td>The type of security attribute to apply.  
Valid values:</td>
</tr>
</tbody>
</table>



---



Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
* Local: A security attribute based on the condition property that is saved only for the ACL it is created in.<br/>
* Existing: An existing security attribute to reference in the security_attribute property.<br/>
<br/>
Default: Local
</td>
</tr>
<tr>
<td>decisionType</td>
<td>String</td>
<td>
An option for whether the ACL should allow or deny access.<br/>
Valid values:<br/>
* allow: The ACL allows access.<br/>
* deny: The ACL denies access.<br/>
<br/>
Default: allow
</td>
</tr>
<tr>
<td>condition</td>
<td>String</td>
<td>
A filter query that specifies the fields and values that must be true for users to access the object. For more information, see <a href="https://docs.servicenow.com/bundle/zurich-application-development/page/security/access-control/reference/r_operators-available-for-filters-and-queries.html" target="_blank">Operators available for filters and queries</a>.<br/>
<br/>
ACLs must include one or more roles, a security attribute, a condition, or a script.
</td>
</tr>
<tr>
<td>roles</td>
<td>Array</td>
<td>
A list of variable identifiers of Role objects or sys_ids of roles that a user must have to access the object. For more information, see <a href="https://developer.servicenow.com/dev.do#!/reference/api/quebec/server_legacy/RoleAPI" target="_blank">Role API - ServiceNow Fluent</a>.<br/>
<br/>
ACLs must include one or more roles, a security attribute, a condition, or a script.
</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
<strong>Note:</strong> Users with the admin role always pass this permissions check because the admin role automatically grants users all other roles.
</td>
</tr>
<tr>
<td>securityAttrib<br>ute</td>
<td>String</td>
<td>
Pre-defined conditions for the ACL to use. For example, whether a user is impersonating another user. For more information about security attributes, see OOB (Out-of-Box) Security Attributes.<br><br>
ACLs must include one or more roles, a security attribute, a condition, or a script.<br><br>
<strong>Note:</strong> For security attributes with the Is localized field set to true, the localOrExisting property of the ACL should be set to Local. If the Is localized field is false, the localOrExisting property should be set to Existing.
</td>
</tr>
<tr>
<td>table</td>
<td>String</td>
<td>
The name of the table to which the ACL applies.<br><br>
This property only applies and is required if the type property is one of the following values: ux_data_broker, ux_page, ux_route, pd_action, or record.
</td>
</tr>
<tr>
<td>field</td>
<td>String</td>
<td>
The name of a field on the table to secure. You can use the wildcard character ("*") to select all fields.
</td>
</tr>
<tr>
<td>name</td>
<td>String</td>
<td>The name of the ACL.</td>
</tr>
</tbody>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement  
ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
This property only applies and is required if the type property is one of the following values: rest_endpoint, ui_page, processor, graphql, client_callable_flow_object, or client_callable_script_include.
</td>
</tr>
<tr>
<td>$meta</td>
<td>Object</td>
<td>
Metadata for the application metadata. With the installMethod property, you can map the application metadata to an output directory that loads only in specific circumstances.  
<pre><code>$meta: {
  installMethod: 'String'
}
</code></pre>
Valid values for installMethod:  
* demo: Outputs the application metadata to the metadata/unload.demo directory to be installed with the application when the **Load demo data** option is selected.  
* first install: Outputs the application metadata to the metadata/unload directory to be installed only the first time an application is installed on an instance.
</td>
</tr>
</tbody>
</table>

## Example

```javascript
import { Acl } from "@servicenow/sdk/core";

export default Acl({
  $id: Now.ID['task_delete_acl'],
  active: true,
  adminOverrides: true,
  type: 'record',
  table: 'task',
  field: 'description',
});
```



---



servicenow  
Zurich Build or modify applications

```javascript
operation: 'delete',
roles: [adminRole, managerRole],
})
```

The roles referenced are defined using the Role object:

```javascript
import { Role } from "@servicenow/sdk/core";

const managerRole = Role({
  $id: Now.ID['manager_role'],
  name: 'x_snc_example.manager'
})

const adminRole = Role({
  $id: Now.ID['admin_role'],
  name: 'x_snc_example.admin',
  containsRoles: [managerRole]
})
```

# Application Menu API - ServiceNow Fluent

The Application Menu API defines menus in the application navigator `[sys_app_application]`.

For general information about application menus, see [Create an application menu])(https://www.servicenow.com/docs/bundle/zurich-application-development/page/administer/auto-test-framework/reference/test-steps-app-navigator-category.html#t_CreateAnApplicationMenu).

Related concepts

* ServiceNow Fluent

## ApplicationMenu object

Create a menu for an application `[sys_app_application]`.

### Properties

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>$id</td>
<td>String or Number</td>
<td>Required. A unique ID for the metadata object. When you build the application, this ID is hashed into a unique sys_id.</td>
</tr>
</tbody>
</table>



---



Zurich Build or modify applications

<table>
    <thead>
    <tr>
        <th>Name</th>
        <th>Type</th>
        <th>Description</th>
    </tr>
    </thead>
    <tr>
        <td></td>
<td></td>
<td>Format: Now.ID['String' or Number]</td>
    </tr>
<tr>
        <td>title</td>
<td>String</td>
<td>Required. The label for the menu in the
<br/>
application navigator.</td>
    </tr>
<tr>
        <td>active</td>
<td>Boolean</td>
<td>Flag that indicates whether the menu
<br/>
appears in the application navigator.
<br/>
Valid values:
<br/>
• true: The menu appears.
<br/>
• false: The menu is hidden.
<br/>
Default: true</td>
    </tr>
<tr>
        <td>roles</td>
<td>Array</td>
<td>A list of variable identifiers of Role objects
<br/>
or names of roles that can access the
<br/>
menu. For more information, see Role API -
<br/>
ServiceNow Fluent.</td>
    </tr>
<tr>
        <td>category</td>
<td>Reference</td>
<td>The variable identifier of a menu
<br/>
category [sys_app_category] that defines
<br/>
the navigation menu style. To define a
<br/>
menu category, use the Record API -
<br/>
ServiceNow Fluent.
<br/>
For general information about menu
<br/>
categories, see Customize menu
<br/>
categories.</td>
    </tr>
<tr>
        <td>hint</td>
<td>String</td>
<td>A short description of the menu that
<br/>
displays as tooltip when hovering over it.</td>
    </tr>
<tr>
        <td>description</td>
<td>String</td>
<td>Additional information about what the
<br/>
application does.</td>
    </tr>
<tr>
        <td>name</td>
<td>String</td>
<td>An internal name to differentiate between
<br/>
applications with the same title.</td>
    </tr>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>order</td>
<td>Number</td>
<td>
The relative position of the application menu in the application navigator.<br>
<br>
Default: 100
</td>
</tr>
<tr>
<td>$meta</td>
<td>Object</td>
<td>
Metadata for the application metadata. With the installMethod property, you can map the application metadata to an output directory that loads only in specific circumstances.<br>
<pre>
$meta: {
  installMethod: 'String'
}
</pre>
Valid values for installMethod:<br>
* demo: Outputs the application metadata to the metadata/unload.demo directory to be installed with the application when the **Load demo data** option is selected.<br>
* first install: Outputs the application metadata to the metadata/unload directory to be installed only the first time an application is installed on an instance.
</td>
</tr>
</tbody>
</table>

**Example**

```javascript
import { ApplicationMenu } from "@servicenow/sdk/core";

ApplicationMenu({
  $id: Now.ID['my_app_menu'],
  title: 'My App Menu',
  hint: 'This is a hint',
  description: 'This is a description',
  category: appCategory,
  roles: ['admin'],
});
```



---



servicenow  
Zurich Build or modify applications

```javascript
active: true,
})
```

The category referenced is defined using the Record object:

```javascript
import { Record } from "@servicenow/sdk/core";

export const appCategory = Record({
    table: 'sys_app_category',
    $id: Now.ID[9],
    data: {
        name: 'example',
        style: 'border-color: #a7cded; background-color: #e3f3ff;',
    },
})
```

# Automated Test Framework Test API - ServiceNow Fluent

The Automated Test Framework Test API defines automated tests `[sys_atf_test]` that you can run to confirm that your instance works after making a change.

For general information about Automated Test Framework tests, see [Automated Test Framework (ATF)].

Related concepts

* ServiceNow Fluent

## Test object

Create an automated test `[sys_atf_test]` containing a series of steps to execute.

### Properties

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>$id</td>
<td>String or Number</td>
<td>Required. A unique ID for the metadata object. When you build the application, this ID is hashed into a unique sys_id.</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

<table>
    <tr>
        <td>Name</td>
<td>Type</td>
        <td colspan="2">Description</td>
    </tr>
<tr>
        <td></td>
<td></td>
        <td colspan="2">Format: Now.ID['String' or Number]</td>
    </tr>
<tr>
        <td>name</td>
<td>String</td>
        <td colspan="2">A unique name for the test.</td>
    </tr>
<tr>
        <td>description</td>
<td>String</td>
        <td colspan="2">A description of what the test does.</td>
    </tr>
<tr>
        <td>active</td>
<td>Boolean</td>
        <td colspan="2">Flag that indicates whether the test is
<br/>
active.
<br/>
Valid values:
<br/>
• true: The test is active.
<br/>
• false: The test isn't active.
<br/>
Default: true</td>
    </tr>
<tr>
        <td>failOnServerE
<br/>
rror</td>
<td>Boolean</td>
        <td colspan="2">Flag that indicates whether to fail when a
<br/>
server error occurs during the test.
<br/>
Valid values:
<br/>
• true: The test fails when a server error
<br/>
occurs.
<br/>
• false: The test doesn't fail when a server
<br/>
error occurs.
<br/>
Default: true</td>
    </tr>
<tr>
        <td rowspan="2">configuratio
<br/>
nFunction</td>
        <td rowspan="2">Function</td>
        <td rowspan="2"></td>
<td>The steps of the test. Test steps are passed
<br/>
as statements within the atf function. For
<br/>
example:</td>
    </tr>
<tr>
        <td>(atf) => {
<br/>
atf.form.openNewForm({
<br/>
table: 'sn_example_table
<br/>
',
<br/>
formUI: 'standard_ui',
<br/>
view: '',</td>
    </tr>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
<pre>              })
              }</pre>
For more information about test steps, see  
<a href="https://docs.servicenow.com/bundle/zurich-application-development/page/build/app-store/dev_portal/test-steps.html#supported-test-steps">Supported test steps</a>.
</td>
</tr>
<tr>
<td>$meta</td>
<td>Object</td>
<td>
Metadata for the application metadata.  
With the installMethod property, you can map the application metadata to an output directory that loads only in specific circumstances.  

<pre>$meta: {
  installMethod: 'String'
}</pre>

Valid values for installMethod:  

* demo: Outputs the application metadata to the metadata/unload.demo directory to be installed with the application when the **Load demo data** option is selected.  
* first install: Outputs the application metadata to the metadata/unload directory to be installed only the first time an application is installed on an instance.
</td>
</tr>
</tbody>
</table>

## Example

The output values of test steps with output variables can be saved as variables and used as inputs to other steps using the syntax `output.<output-variable>`. The output variables can be used both directly as inputs on appropriate fields or inside of a template string, such as with `atf.server.log` in the following example.

```javascript
import { Test } from '@servicenow/sdk/core'
import '@servicenow/sdk-core/global'
```



---


servicenow Zurich Build or modify applications

```javascript
Test({
  active: true,
  failOnServerError: true,
  name: 'Simple example',
  description: 'An illustrative test written in fluent',
  $id: Now.ID[1],
},
(atf) => {
  atf.form.openNewForm({
    table: 'sn_table_app_reptile_table',
    formUI: 'standard_ui',
    view: '',
  })
  atf.form.setFieldValue({
    table: 'sn_table_app_reptile_table',
    formUI: 'standard_ui',
    fieldValues: {
      reptiles: 'lizard' as any,
    },
  })
  const output = atf.form.submitForm({ assertType: 'form_submitted_to_server', formUI: 'standard_ui' })
  atf.server.recordValidation({
    recordId: output.record_id,
    table: 'sn_table_app_reptile_table',
    assertType: 'record_validated',
    enforceSecurity: true,
    fieldValues: 'reptiles=lizard',
  })
  atf.server.log({
    log: `Submitted record with sys_id: ${output.record_id} to table ${output.table}`
  })
}
)
```

## Supported test steps

The following test steps are supported. For information about step properties, see the Automated Test Framework (ATF) test step categories documentation.



---



servicenow  
Zurich Build or modify applications

# Note:
Some fields available for test steps on forms aren't available as properties in ServiceNow Fluent.

## Test steps

<table>
<thead>
<tr>
<th>Category</th>
<th>Steps</th>
</tr>
</thead>
<tbody>
<tr>
<td>Application Navigator category</td>
<td>
<ul>
<li>atf.applicationNavigator.applicationMenuVisibility</li>
<li>atf.applicationNavigator.moduleVisibility</li>
<li>atf.applicationNavigator.navigateToModule</li>
</ul>
</td>
</tr>
<tr>
<td>Email category</td>
<td>
<ul>
<li>atf.email.generateInboundEmail</li>
<li>atf.email.generateInboundReplyEmail</li>
<li>atf.email.generateRandomString</li>
<li>atf.email.validateOutboundEmail</li>
<li>atf.email.validateOutboundEmailGeneratedByFlow</li>
<li>atf.email.validateOutboundEmailGeneratedByNotification</li>
</ul>
</td>
</tr>
<tr>
<td>Form category</td>
<td>
<ul>
<li>atf.form.addAttachmentsToForm</li>
<li>atf.form.clickDeclarativeAction</li>
<li>atf.form.clickModalButton</li>
<li>atf.form.clickUIAction</li>
<li>atf.form.declarativeActionVisibility</li>
</ul>
</td>
</tr>
</tbody>
</table>



---


Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Category</th>
<th>Steps</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td>
* `atf.form.fieldStateValidation`  
* `atf.form.fieldValueValidation`  
* `atf.form.openExistingRecord`  
* `atf.form.openNewForm`  
* `atf.form.setFieldValue`  
* `atf.form.submitForm`  
* `atf.form.uiActionVisibility`  
</td>
</tr>
<tr>
<td>Forms in Service Portal category</td>
<td>
* `atf.form_SP.addAttachmentsToForm`  
* `atf.form_SP.clickUIAction_SP`  
* `atf.form_SP.fieldStateValidation_SP`  
* `atf.form_SP.fieldValueValidation_SP`  
* `atf.form_SP.openForm_SP`  
* `atf.form_SP.openServicePortalPage`  
* `atf.form_SP.setFieldValue_SP`  
* `atf.form_SP.submitForm_SP`  
* `atf.form_SP.uiActionVisibilityValidation_SP`  
</td>
</tr>
<tr>
<td>Quick start tests for Dashboards</td>
<td>
* `atf.reporting.responsiveDashboard`  
* `atf.reporting.responsiveDashboardSharing`  
</td>
</tr>
<tr>
<td>REST category</td>
<td>
* `atf.rest.assertJsonResponsePayloadElement`  
* `atf.rest.assertResponseHeader`  
</td>
</tr>
</tbody>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement  
ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Category</th>
<th>Steps</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td>
* `atf.rest.assertResponseJSONPayloadIsValid`  
* `atf.rest.assertResponsePayload`  
* `atf.rest.assertResponseTime`  
* `atf.rest.assertResponseXMLPayloadIsWellFormed`  
* `atf.rest.assertStatusCode`  
* `atf.rest.assertStatusCodeName`  
* `atf.rest.assertXMLResponsePayloadElement`  
* `atf.rest.sendRestRequest`  
</td>
</tr>
<tr>
<td>Server category</td>
<td>
* `atf.server.addAttachmentsToExistingRecord`  
* `atf.server.checkoutShoppingCart`  
* `atf.server.createUser`  
* `atf.server.impersonate`  
* `atf.server.log`  
* `atf.server.recordDelete`  
* `atf.server.recordInsert`  
* `atf.server.recordQuery`  
* `atf.server.recordUpdate`  
* `atf.server.recordValidation`  
* `atf.server.replayRequestItem`  
* `atf.server.runServerSideScript`  
* `atf.server.searchForCatalogItem`  
</td>
</tr>
</tbody>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Category</th>
<th>Steps</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td>• atf.server.setOutputVariables</td>
</tr>
<tr>
<td rowspan="11">Service Catalog category</td>
<td>• atf.catalog.addItemToShoppingCart</td>
</tr>
<tr>
<td>• atf.catalog.openCatalogItem</td>
</tr>
<tr>
<td>• atf.catalog.openRecordProducer</td>
</tr>
<tr>
<td>• atf.catalog.orderCatalogItem</td>
</tr>
<tr>
<td>• atf.catalog.setCatalogItemQuantity</td>
</tr>
<tr>
<td>• atf.catalog.setVariableValue</td>
</tr>
<tr>
<td>• atf.catalog.submitRecordProducer</td>
</tr>
<tr>
<td>• atf.catalog.validatePriceAndRecurringPrice</td>
</tr>
<tr>
<td>• atf.catalog.variableStateValidation</td>
</tr>
<tr>
<td>• atf.catalog.validateVariableValue</td>
</tr>
<tr>
<td></td>
<td></td>
</tr>
<tr>
<td rowspan="8">Service Catalog in Service Portal category</td>
<td>• atf.catalog_SP.addItemtoShoppingCart_SP</td>
</tr>
<tr>
<td>• atf.catalog_SP.addOrderGuidetoShoppingCart_SP</td>
</tr>
<tr>
<td>• atf.catalog_SP.addRowToMultiRowVariableSet_SP</td>
</tr>
<tr>
<td>• atf.catalog_SP.navigatewithinOrderGuide_SP</td>
</tr>
<tr>
<td>• atf.catalog_SP.openCatalogItem_SP</td>
</tr>
<tr>
<td>• atf.catalog_SP.openOrderGuide_SP</td>
</tr>
<tr>
<td>• atf.catalog_SP.openRecordProducer_SP</td>
</tr>
</tbody>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---


Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Category</th>
<th>Steps</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td>
* atf.catalog_SP.orderCatalogItem_SP<br>
* atf.catalog_SP.reviewIteminOrderGuide_SP<br>
* atf.catalog_SP.reviewOrderGuideSummary_SP<br>
* atf.catalog_SP.saveCurrentRowOfMultiRowVariableSet_SP<br>
* atf.catalog_SP.setCatalogItemQuantity_SP<br>
* atf.catalog_SP.setVariableValue_SP<br>
* atf.catalog_SP.submitOrderGuide_SP<br>
* atf.catalog_SP.submitRecordProducer_SP<br>
* atf.catalog_SP.validateOrderGuideItem_SP<br>
* atf.catalog_SP.validatePriceAndRecurringPrice_SP<br>
* atf.catalog_SP.variableStateValidation_SP<br>
* atf.catalog_SP.validateVariableValue_SP
</td>
</tr>
</tbody>
</table>

## Business Rule API - ServiceNow Fluent

The Business Rule API defines server-sides scripts `[sys_script]` that run when a record is displayed, inserted, updated, or deleted, or when a table is queried.

For general information about business rules, see [Classic Business rules])(https://www.servicenow.com/docs/csh?topicname=c_BusinessRules&version=zurich&pubname=zurich-api-reference).

Related concepts

* ServiceNow Fluent



---



servicenow  
Zurich Build or modify applications

# BusinessRule object

Create a business rule [`sys_script`] that automatically changes values in form fields when certain server-side conditions are met.

## Properties

Name
Type
Description

<table>
    <thead>
    <tr>
        <th>$id</th>
        <th>String or
Number</th>
        <th>Required. A unique ID for the metadata
<br/>
object. When you build the application,
<br/>
this ID is hashed into a unique sys_id.
<br/>
Format: Now.ID['String' or Number]</th>
    </tr>
    </thead>
    <tr>
        <td>name</td>
<td>String</td>
<td>Required. A name for the business rule.</td>
    </tr>
<tr>
        <td>table</td>
<td>String</td>
<td>Required. The name of the table on which
<br/>
the business rule runs.</td>
    </tr>
<tr>
        <td>script</td>
<td>Script</td>
<td>A custom script runs when the defined
<br/>
conditions are true. This property supports
<br/>
a function from a JavaScript module, a
<br/>
reference to another file in the application
<br/>
that contains a script, or inline JavaScript.
<br/>
Format:
<br/>
• For functions, use the name of a
<br/>
function, function expression, or default
<br/>
function exported from a JavaScript
<br/>
module and import it into the .now.ts
<br/>
file. For information about JavaScript
<br/>
modules, see JavaScript modules and
<br/>
third-party libraries.
<br/>
• To use text content from another
<br/>
file, refer to a file in the
<br/>
application using the following format:
<br/>
Now.include('path/to/file').</td>
    </tr>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
* To provide an inline script, use string literals or template literals for multiple lines of code: `Script` or `Script`.
</td>
</tr>
<tr>
<td>order</td>
<td>Number</td>
<td>
A number indicating the sequence in which the business rule should run. If there are multiple rules on a particular activity, the rules run in the order specified, from lowest to highest.<br/><br/>
Default: 100
</td>
</tr>
<tr>
<td>active</td>
<td>Boolean</td>
<td>
Flag that indicates whether the business rule is enabled.<br/>
Valid values:<br/><br/>
* true: The business rule is enforced.<br/>
* false: The business rule isn't enforced.<br/><br/>
Default: true
</td>
</tr>
<tr>
<td>when</td>
<td>String</td>
<td>
The time that the business rule should execute. For more information about when business rules run, see [How business rules work])(https://docs.servicenow.com/bundle/zurich-api-reference/page/script/business-rules/concept/c_BusinessRules.html#r_HowBusinessRulesWork).<br/>
Valid values:<br/><br/>
* before<br/>
* after<br/>
* async<br/>
* display<br/><br/>
Default: before
</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>action</td>
<td>Array</td>
<td>
The record options that the business rule applies to. For more information about business rule actions, see How business rules work.  
Valid values:  
* insert  
* update  
* delete  
* query
</td>
</tr>
<tr>
<td>addMessage</td>
<td>Boolean</td>
<td>
Flag that indicates whether to add a message that appears when the business rule runs.  
Valid values:  
* true: Displays a message.  
* false: Doesn't display a message.  

Default: false
</td>
</tr>
<tr>
<td>abortAction</td>
<td>Boolean</td>
<td>
Flag that indicates whether to abort the current database transaction. For example, on a before insert business rule, if the conditions are met, don't insert the record into the database.  
Valid values:  
* false: Doesn't abort the current database transaction.  
* true: Aborts the current database transaction. You can't perform additional actions on the record, such as setting field values and running scripts. You can still display a message
</td>
</tr>
</tbody>
</table>



---



Zurich Build or modify applications

Name
Type
Description

<table>
    <thead>
    <tr>
        <th></th>
        <th></th>
        <th>to users with the addMessage and
<br/>
message properties.
<br/>
Default: false</th>
    </tr>
    </thead>
    <tr>
        <td>message</td>
<td>String</td>
<td>A message that appears when the
<br/>
business rule runs.</td>
    </tr>
<tr>
        <td>roleConditio
<br/>
ns</td>
<td>Array</td>
<td>A list of variable identifiers of Role objects
<br/>
that users who are modifying records in
<br/>
the table must have for the business rule
<br/>
to run. For more information, see Role API -
<br/>
ServiceNow Fluent.</td>
    </tr>
<tr>
        <td>condition</td>
<td>String</td>
<td>A JavaScript conditional statement that
<br/>
specifies the fields and values that must
<br/>
be true for the script to run. This property
<br/>
supports inline JavaScript or a reference
<br/>
to another file in the application that
<br/>
contains a script.
<br/>
Note: Don't use this property if you
<br/>
include the condition statement with
<br/>
the filterCondition or script properties.
<br/>
By specifying the condition statement
<br/>
with this property, the condition is
<br/>
evaluated separately, and the business
<br/>
rule runs only if the condition is
<br/>
true. To have the condition statement
<br/>
reevaluated a second time before
<br/>
running an async business rule, set the
<br/>
glide.businessrule.async_condition_check
<br/>
system property to true.
<br/>
Format:
<br/>
• To use text content from another
<br/>
file, refer to a file in the
<br/>
application using the following format:
<br/>
Now.include('path/to/file').</td>
    </tr>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---


Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
* To provide an inline script, use string literals or template literals for multiple lines of code: ` 'Script' or `Script` `.
</td>
</tr>
<tr>
<td>filterCondition</td>
<td>String</td>
<td>
A filter query that specifies the fields and values that must be true for the business rule to run. For more information, see <a href="https://docs.servicenow.com/bundle/zurich-application-development/page/script/server-scripting/concept/c_operators_available_for_filters_and_queries.html">Operators available for filters and queries</a>.
</td>
</tr>
<tr>
<td>setFieldValue</td>
<td>String</td>
<td>
The values to set for fields in the table. This can be provided as an encoded query, such as <code>setFieldValue: 'sec_created=false^EQ'</code>.
</td>
</tr>
<tr>
<td>description</td>
<td>String</td>
<td>A description of what the business rule does.</td>
</tr>
<tr>
<td>$meta</td>
<td>Object</td>
<td>
Metadata for the application metadata. With the installMethod property, you can map the application metadata to an output directory that loads only in specific circumstances.  
<pre>
$meta: {
    installMethod: 'String'
}
</pre>
Valid values for installMethod:  
* demo: Outputs the application metadata to the metadata/unload.demo directory to be installed with the application when the **Load demo data** option is selected.  
* first install: Outputs the application metadata to the metadata/unload directory to be installed only the first time an application is installed on an instance.
</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

# Example

```javascript
import { BusinessRule } from '@servicenow/sdk/core'
import { FunctionExport, FunctionExpression } from '../server/scripts.js'
import DefaultExportFunction from '../server/scripts.js'

const BR1 = BusinessRule({
  name: 'exportedFunction',
  table: 'x_snc_table',
  when: 'after',
  action: ['update', 'delete', 'insert'],
  script: FunctionExport,
  order: 100,
  active: true,
  addMessage: false,
  message: '<p>message</p>',
  abortAction: false,
  $id: NOW.ID[0],
})

const BR2 = BusinessRule({
  name: 'businessrule2',
  table: 'x_snc_table',
  script: FunctionExpression,
  when: 'after',
  action: ['update'],
  $id: NOW.ID[1],
})

const BR3 = BusinessRule({
  name: 'businessrule3',
  table: 'x_snc_table',
  script: DefaultExportFunction,
  when: 'after',
  action: ['update'],
  filterCondition: `sys_updated_onSTARTSWITHb^sys_updated_bySTARTSWITHm^EQ
  <item goto="false" or="false" field="sys_updated_on" endquery="false" value="b" operator="STARTSWITH" newquery="false"/>
  <item goto="false" or="false" field="sys_updated_by" endquery="false" value="m" operator="STARTSWITH" newquery=
`
})
```



---


servicenow  
Zurich Build or modify applications

```javascript
"false"/>
   <item goto="false" or="false" field="" endquery="true" value="" operator="=" newquery="false"/>`,
   $id: Now.ID[2],
})

const BR4 = BusinessRule({
  name: 'templateBR',
  action: ['insert'],
  when: 'after',
  table: 'x_snc_table',
  roleConditions: [admin],
  order: 100,
  active: true,
  addMessage: true,
  message: '<p>message</p>',
  script: `gs.info('info')`,
  abortAction: false,
  $id: Now.ID[3],
})
```

## Client Script API - ServiceNow Fluent

The Client Script API defines client-side scripts [`sys_script_client`] that run JavaScript on the client (web browser) when client-based events occur, such as when a form loads, after form submission, or when a field changes value.

For general information about client scripts, see [Client scripts])(https://www.servicenow.com/docs/csh?topicname=client-scripts&version=zurich&pubname=zurich-api-reference).

Related concepts

* ServiceNow Fluent

**ClientScript object**

Create a client script [`sys_script_client`] to configure forms, form fields, and field values while the user is using the form.



---


Zurich Build or modify applications

# Properties

Name
Type
Description

<table>
    <thead>
    <tr>
        <th>$id</th>
        <th>String or
Number</th>
        <th>Required. A unique ID for the metadata
<br/>
object. When you build the application,
<br/>
this ID is hashed into a unique sys_id.
<br/>
Format: Now.ID['String' or Number]</th>
    </tr>
    </thead>
    <tr>
        <td>table</td>
<td>String</td>
<td>Required. The name of the table on which
<br/>
the client script runs.</td>
    </tr>
<tr>
        <td>name</td>
<td>String</td>
<td>Required. The name of the client script.</td>
    </tr>
<tr>
        <td>active</td>
<td>Boolean</td>
<td>Flag that indicates whether the client
<br/>
script is enabled.
<br/>
Valid values:
<br/>
• true: The script is enabled.
<br/>
• false: The script isn't enabled.
<br/>
Default: true</td>
    </tr>
<tr>
        <td>appliesExten
<br/>
ded</td>
<td>Boolean</td>
<td>Flag that indicates whether the client
<br/>
script applies to tables extended from the
<br/>
specified table.
<br/>
Valid values:
<br/>
• true: The script applies to extended
<br/>
tables.
<br/>
• false: The script doesn't apply to
<br/>
extended tables.
<br/>
Default: false</td>
    </tr>
<tr>
        <td>uiType</td>
<td>String</td>
<td>The user interface to which the client
<br/>
script applies.
<br/>
Valid values:</td>
    </tr>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.


---



servicenow  
Zurich Build or modify applications

Name
Type
Description

<table>
    <thead>
    <tr>
        <th></th>
        <th></th>
        <th>• desktop
<br/>
• mobile_or_service_portal
<br/>
• all
<br/>
Default: desktop</th>
    </tr>
    </thead>
    <tr>
        <td>description</td>
<td>String</td>
<td>A description of the functionality and
<br/>
purpose of the client script.</td>
    </tr>
<tr>
        <td>messages</td>
<td>String</td>
<td>Text strings that are available to the
<br/>
client script as localized messages
<br/>
using getmessage('[message]'). For more
<br/>
information, see Translate a client script
<br/>
message.</td>
    </tr>
<tr>
        <td>isolateScript</td>
<td>Boolean</td>
<td>Flag that indicates whether the script runs
<br/>
in strict mode, with access to direct DOM,
<br/>
jQuery, prototype, and the window object
<br/>
turned off.
<br/>
Valid values:
<br/>
• true: Isolate the script and don't run it in
<br/>
strict mode.
<br/>
• false: Run the script in strict mode.
<br/>
Default: false</td>
    </tr>
<tr>
        <td>script</td>
<td>Script</td>
<td>A client-side script that runs in the browser.
<br/>
This property supports inline JavaScript
<br/>
or a reference to another file in the
<br/>
application that contains a script.
<br/>
Format:
<br/>
• To use text content from another
<br/>
file, refer to a file in the
<br/>
application using the following format:
<br/>
Now.include('path/to/file').</td>
    </tr>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
* To provide an inline script, use string literals or template literals for multiple lines of code: `Script` or `Script`.
</td>
</tr>
<tr>
<td>global</td>
<td>Boolean</td>
<td>
Flag that indicates on which views of the table the client script runs.  
Valid values:  
* true: The script runs on all views.  
* false: The script runs only on the specified views.  

Default: true
</td>
</tr>
<tr>
<td>view</td>
<td>String</td>
<td>
The views of the table on which the client script runs. This property applies only when the global property is set to false.
</td>
</tr>
<tr>
<td>type</td>
<td>String</td>
<td>
The type of client script, which defines when it runs. For more information about the supported types, see Client scripts.  
Valid values:  
* onCellEdit: Runs when the list editor changes a cell value.  
* onChange: Runs when a particular field value changes on the form.  
* onLoad: Runs when the system first renders the form and before users can enter data. Typically, onLoad() client scripts perform client-side-manipulation of the current form or set default record values.  
* onSubmit: Runs when a form is submitted. Typically, onSubmit() scripts validate things on the form and ensure
</td>
</tr>
</tbody>
</table>



---



Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>that the submission makes sense. An onSubmit() client script can cancel form submission by returning a value of false.</td>
</tr>
<tr>
<td>field</td>
<td>String</td>
<td>A field on the table that the client script applies to. This property applies only when the type property is set to onChange or onCellEdit.</td>
</tr>
<tr>
<td>$meta</td>
<td>Object</td>
<td>
Metadata for the application metadata. With the installMethod property, you can map the application metadata to an output directory that loads only in specific circumstances.<br/>
<pre>
$meta: {
  installMethod: 'String'
}
</pre>
Valid values for installMethod:<br/>
<ul>
<li>demo: Outputs the application metadata to the metadata/unload.demo directory to be installed with the application when the <strong>Load demo data</strong> option is selected.</li>
<li>first install: Outputs the application metadata to the metadata/unload directory to be installed only the first time an application is installed on an instance.</li>
</ul>
</td>
</tr>
</tbody>
</table>

## Example

```javascript
import { ClientScript } from '@servicenow/sdk/core'

export const cs = ClientScript({
  $id: Now.ID['my_scripts'],
  name: 'my_scripts',
  table: 'incident',
```



---


Zurich Build or modify applications

```javascript
active: true,
appliesExtended: false,
global: true,
uiType: 'all',
messages: '',
isolateScript: false,
type: 'onLoad',
script: Now.include('../client/client-script.js'),
}
```

The client script is defined in the client-script.js file referenced from the script property. For example:

```javascript
function onLoad() {
  const x = 'util' 
  g_form.addInfoMessage(x)
}
```

## Cross-Scope Privilege API - ServiceNow Fluent

The Cross-Scope Privilege API defines cross-scope privileges `[sys_scope_privilege]` for runtime access tracking.

Runtime access tracking allows administrators to manage script access to application resources by creating a list of script operations and targets that the system authorizes to run. For general information about cross-scope privileges, see [Cross-scope privilege record])(https://www.servicenow.com/docs/bundle/zurich-application-development/page/build/applications/reference/c_CrossScopePrivilegeRecord.html).

### Related concepts

* ServiceNow Fluent

### CrossScopePrivilege object

Configure cross-scope privileges `[sys_scope_privilege]` that determine which script operations and targets the system allows to run in the application.



---



Zurich Build or modify applications

# Properties

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>$id</td>
<td>String or Number</td>
<td>
Required. A unique ID for the metadata object. When you build the application, this ID is hashed into a unique sys_id.<br><br>
Format: <code>Now.ID['String' or Number]</code>
</td>
</tr>
<tr>
<td>status</td>
<td>String</td>
<td>
Required. The authorization for this record. Valid values:<br><br>
* requested<br>
* allowed<br>
* denied
</td>
</tr>
<tr>
<td>operation</td>
<td>String</td>
<td>
Required. The operation that the script performs on the target. The target type determines the available operations.<br><br>
Tables [sys_db_object] support the read, write, create, and delete operations. Script includes [sys_script_include] and script objects [sys_db_object] only support the execute operation.<br><br>
Valid values:<br><br>
* create<br>
* delete<br>
* read<br>
* write<br>
* execute
</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

Name
Type
Description

<table>
    <tr>
        <td>targetName</td>
<td>String</td>
        <td colspan="2">Required. The name of the table, script
<br/>
include, or script object being requested.</td>
    </tr>
<tr>
        <td>targetScope</td>
<td>String</td>
        <td colspan="2">Required. The application scope from
<br/>
which resources are requested.</td>
    </tr>
<tr>
        <td>targetType</td>
<td>String</td>
        <td colspan="2">Required. The type of request: script
<br/>
include, script object, or table.
<br/>
Valid values:
<br/>
• sys_script_include
<br/>
• scriptable
<br/>
• sys_db_object</td>
    </tr>
<tr>
        <td></td>
<td></td>
        <td colspan="2">Metadata for the application metadata.
<br/>
With the installMethod property, you can
<br/>
map the application metadata to an
<br/>
output directory that loads only in specific
<br/>
circumstances.</td>
    </tr>
<tr>
        <td rowspan="2">$meta</td>
        <td rowspan="2">Object</td>
<td>$meta: {
<br/>
installMethod: 'String'
<br/>
}</td>
    </tr>
</table>

Valid values for installMethod:

* demo: Outputs the application metadata to the metadata/unload.demo directory to be installed with the application when the Load demo data option is selected.
* first install: Outputs the application metadata to the metadata/unload directory to be installed only the first time an application is installed on an instance.

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement  
ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---


Zurich Build or modify applications

## Example

```javascript
import { CrossScopePrivilege } from '@servicenow/sdk/core'

CrossScopePrivilege({
  $id: Now.ID['cross_1'],
  status: 'allowed',
  operation: 'execute',
  targetName: 'Script type',
  targetScope: 'x_snc_example',
  targetType: 'scriptable',
})
```

# List API - ServiceNow Fluent

The List API defines list views `[sys_ui_list]` for tables.

For general information about lists, see [ServiceNow AI Platform® list administration])(https://www.servicenow.com/docs/csh?topicname=p_ListAdministration&version=zurich&pubname=zurich-platform-administration).

Related concepts

* ServiceNow Fluent

## List object

Configure lists `[sys_ui_list]` and their views.

### Properties

<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Type</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>table</td>
<td>String</td>
<td>Required. The name of the table to which the list applies.</td>
    </tr>
<tr>
      <td>view</td>
<td>Reference or String</td>
<td>Required. The variable identifier or name of the UI view `[sys_ui_view]` to apply to the list or the default view.</td>
    </tr>
  </tbody>
</table>



---



Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
To define a UI view, see <a href="https://developer.servicenow.com/dev.do#!/reference/api/quebec/server_apis/record_api">Record API - ServiceNow Fluent</a>.<br><br>
To use the default view (<code>default_view</code>), you must import it:<br>
<pre><code>import { default_view } from '@servicenow/sdk/core'</code></pre>
</td>
</tr>
<tr>
<td>columns</td>
<td>Array</td>
<td>
Required. A list of columns in the table to display in the list, specified using the column name and position in the list.
</td>
</tr>
<tr>
<td>$meta</td>
<td>Object</td>
<td>
Metadata for the application metadata. With the <code>installMethod</code> property, you can map the application metadata to an output directory that loads only in specific circumstances.<br>
<pre><code>$meta: {
  installMethod: 'String'
}</code></pre>
Valid values for <code>installMethod</code>:<br><br>
* <strong>demo</strong>: Outputs the application metadata to the <code>metadata/unload.demo</code> directory to be installed with the application when the <strong>Load demo data</strong> option is selected.<br><br>
* <strong>first install</strong>: Outputs the application metadata to the <code>metadata/unload</code> directory to be installed only the first time an application is installed on an instance.
</td>
</tr>
</tbody>
</table>

## Example

```javascript
import { List } from "@servicenow/sdk/core";

List({
```



---


Zurich Build or modify applications

```javascript
$id: Now.ID["app_task_view_list"],
table: "cmdb_ci_server",
view: app_task_view,
columns: [
     { element: "name", position: 0 },
     { element: "business_unit", position: 1 },
     { element: "vendor", position: 2 },
     { element: "cpu_type", position: 3 },
],
});
```

The UI view definition referenced is defined using the Record object:

```javascript
import { Record } from "@servicenow/sdk/core";

const app_task_view = Record({
  $id: Now.ID['app_task_view'],
  table: 'sys_ui_view',
  data: {
    name: 'app_task_view',
    title: 'app_task_view'
  }
})
```

## Property API - ServiceNow Fluent

The Property API defines system properties `[sys_properties]` that control instance behavior.

For general information about system properties, see [Add a system property])(https://docs.servicenow.com/bundle/zurich-platform-administration/page/administer/reference-pages/reference/r_AvailableSystemProperties.html#t_AddAPropertyUsingSysPropsList).

Related concepts

* ServiceNow Fluent

### Property object

Add a system property `[sys_properties]` for configuring an aspect of an application.



---



Zurich Build or modify applications

# Properties

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>$id</td>
<td>String or Number</td>
<td>
Required. A unique ID for the metadata object. When you build the application, this ID is hashed into a unique sys_id.<br><br>
Format: <code>Now.ID['String' or Number]</code>
</td>
</tr>
<tr>
<td>name</td>
<td>String</td>
<td>
Required. The name of the property beginning with the application scope in the following format: <code>&lt;scope&gt;.&lt;name&gt;</code>.
</td>
</tr>
<tr>
<td>value</td>
<td>Any</td>
<td>
A value for the property. The value must be the correct data type.<br><br>
All property values are stored as strings. When retrieving properties via the gs.getProperty() method, treat the results as strings. For example, a true | false property returns 'true' or 'false' (strings), not the Boolean equivalent.
</td>
</tr>
<tr>
<td>type</td>
<td>String</td>
<td>
A data type for the property value.<br><br>
Valid values: string, integer, boolean, choicelist, color, date_format, image, password, password2, short_string, time_format, timezone, uploaded_image
</td>
</tr>
<tr>
<td>description</td>
<td>String</td>
<td>A description of what the property does.</td>
</tr>
<tr>
<td>choices</td>
<td>Array</td>
<td>
A comma-separated list of choice values. This property only applies if the type property is set to <code>choicelist</code>.<br><br>
If you need a different choice label and value, use an equal sign (=) to separate the label from the value. For example,
</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
`['Blue=0000FF', 'Red=FF0000', 'Green=00FF00']` displays **Blue**, **Red**, and **Green** in the list, and saves the corresponding hex value in the property value field.
</td>
</tr>
<tr>
<td>roles</td>
<td>Object</td>
<td>
The variable identifiers of Role objects or names of roles that have read or write access to the property. For example:  
<pre>
roles: {
  read: [activity_admin, 'app_user'],
  write: [admin]
}
</pre>
For more information, see Role API - ServiceNow Fluent.
</td>
</tr>
<tr>
<td>ignoreCache</td>
<td>Boolean</td>
<td>
Flag that indicates whether to cache flush when the value of the property is set.

The system stores system property values in server-side caches to avoid querying the database for configuration settings. When you change a system property value, the system flushes the cache for the System Properties [sys_properties] table. Use this field to determine whether to flush this property's value from all other server-side caches.

Valid values:

* true: The system ignores flushing some server-side caches, thus flushing only the cache for the System Properties [sys_properties] table and preserving the prior property value in all other caches. This option avoids the performance cost
</td>
</tr>
</tbody>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved. Terms of Use Privacy Statement  
ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
of flushing all caches and retrieving new property values. Generally, you should only set this property to <code>true</code> when you have a system property that changes more frequently than once a month, and the property value is only stored in the System Properties [sys_properties] table table.<br/><br/>
* false: The system flushes all server-side caches and retrieves the current property value from the database. Set this property to false for all caches to have the current property value.<br/><br/>
Default: false
</td>
</tr>
<tr>
<td>isPrivate</td>
<td>Boolean</td>
<td>
Flag that indicates whether to exclude the property from being imported via update sets.<br/><br/>
Keeping system properties private helps prevent settings in one instance from overwriting values in another instance. For example, you might not want a system property in a development instance to use the same value as a production instance.<br/><br/>
Valid values:<br/>
* true: The property isn’t included in update sets.<br/>
* false: The property is included in update sets.<br/><br/>
Default: false
</td>
</tr>
<tr>
<td>$meta</td>
<td>Object</td>
<td>Metadata for the application metadata.</td>
</tr>
</tbody>
</table>



---


Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
With the installMethod property, you can map the application metadata to an output directory that loads only in specific circumstances.  
<br/>
<pre>
$meta: {
  installMethod: 'String'
}
</pre>
Valid values for installMethod:  
<ul>
<li>demo: Outputs the application metadata to the metadata/unload.demo directory to be installed with the application when the <strong>Load demo data</strong> option is selected.</li>
<li>first install: Outputs the application metadata to the metadata/unload directory to be installed only the first time an application is installed on an instance.</li>
</ul>
</td>
</tr>
</tbody>
</table>

### Example

```javascript
import { Property } from '@servicenow/sdk/core'

Property({
  $id: Now.ID['1234'],
  name: 'x_snc_app.some.new.prop',
  type: 'string',
  value: 'hello',
  description: 'A new property',
  roles: {
    read: ['admin'],
    write: [adminRole, managerRole],
  },
  ignoreCache: false,
  isPrivate: false,
})
```

The roles referenced are defined using the Role object:



---



Zurich Build or modify applications

```javascript
import { Role } from "@servicenow/sdk/core";

const managerRole = Role({
    $id: Now.ID['manager_role'],
    name: 'x_snc_example.manager'
})

const adminRole = Role({
    $id: Now.ID['admin_role'],
    name: 'x_snc_example.admin',
    containsRoles: [managerRole]
})
```

# Record API - ServiceNow Fluent

The Record API defines records in any table. Use the Record API to define application metadata that doesn't have a dedicated ServiceNow Fluent API.

Related concepts

* ServiceNow Fluent

## Record object

Add data to any table with a record.

### Properties

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>$id</td>
<td>String or Number</td>
<td>Required. A unique ID for the metadata object. When you build the application, this ID is hashed into a unique sys_id.<br><br>Format: <code>Now.ID['String' or Number]</code></td>
</tr>
<tr>
<td>table</td>
<td>String</td>
<td>Required. The name of the table to which the record belongs.</td>
</tr>
</tbody>
</table>



---



Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>data</td>
<td>Object</td>
<td>
Fields and their values in the table. For example:
<pre>
data: {
  state: 'Ready',
  task: 'Add demo data'
}
</pre>
To use text content from another file, refer to a file in the application using the <code>Now.include</code> syntax.
<pre>
data: {
  script: Now.include('./script-file.js'),
  html: Now.include('./html-file.html'),
  css: Now.include('./css-file.css')
}
</pre>
</td>
</tr>
<tr>
<td>$meta</td>
<td>Object</td>
<td>
Metadata for the application metadata. With the installMethod property, you can map the application metadata to an output directory that loads only in specific circumstances.
<pre>
$meta: {
  installMethod: 'String'
}
</pre>
Valid values for installMethod:
* demo: Outputs the application metadata to the metadata/unload.demo directory to be installed with the application when the **Load demo data** option is selected.
* first install: Outputs the application metadata to the metadata/unload directory to be installed only the first
</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>time an application is installed on an instance.</td>
</tr>
</tbody>
</table>

**Example**

In this example, a record defining a menu category is added to the Menu Category `[sys_app_category]` table. The menu category style is defined in the `css-file.css` file.

```javascript
import { Record } from "@servicenow/sdk/core";

export const appCategory = Record({
  table: 'sys_app_category',
  $id: Now.ID[9],
  data: {
    name: 'example',
    style: Now.include('./css-file.css'),
  },
})
```

In this example, a record defining an incident is added to the Incident `[incident]` table.

```javascript
import { Record } from '@servicenow/sdk/core';

export const incident1 = Record({
  $id: Now.ID['incident-1'],
  table: 'incident',
  data: {
    active: 'true',
    approval: 'not requested',
    description: 'Unable to send or receive emails.',
    incidentState: '1',
    shortDescription: 'Email server is down.',
    subcategory: 'email',
    callerId: '77ad8176731313005754660c4cf6a7de',
  }
})
```

In this example, a record defining a server is added to the Server `[cmdb_ci_server]` table.

</page_header>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved. Terms of Use Privacy Statement  
ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---


Zurich Build or modify applications

```javascript
import { Record } from '@servicenow/sdk/core';

export const ciserver1 = Record({
  $id: Now.ID['cmdb-ci-server-1'],
  table: 'cmdb_ci_server',
  data: {
    assetTag: 'P1000199',
    attested: 'false',
    canPrint: 'false',
    company: 'e7c1f3d53790200044e0bfc8bcbe5deb',
    cost: '2160',
    costCc: 'USD',
    cpuSpeed: '633',
    cpuType: 'GenuineIntel',
    diskSpace: '100',
    manufacturer: 'b7e7d7d8c0a8016900a5d7f291acce5c',
    name: 'DatabaseServer1',
    os: 'Linux Red Hat',
    shortDescription: 'DB Server',
    subcategory: 'Computer',
  }
})
```

# Role API - ServiceNow Fluent

The Role API defines roles `[sys_user_role]` that grant specific permissions to users of an application.

For general information about user roles, see [Managing roles])(https://www.servicenow.com/docs/csh?topicname=ua-creating-roles&version=zurich&pubname=zurich-platform-administration).

Related concepts

* ServiceNow Fluent

**Role object**

Create a role `[sys_user_role]` to control access to applications and their features.

</page_header>

~~PDF generated on December 10, 2025~~  
©2025 ServiceNow. All rights reserved. Terms of Use Privacy Statement  
ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---


Zurich Build or modify applications

## Properties

Name
Type
Description

<table>
    <thead>
    <tr>
        <th>name</th>
        <th>String</th>
        <th>A name for the role beginning with the
<br/>
application scope in the following format:
<br/>
<scope>.<name>.</th>
    </tr>
    </thead>
    <tr>
        <td>assignableBy</td>
<td>String</td>
<td>Other roles that can assign this role to
<br/>
users.</td>
    </tr>
<tr>
        <td>canDelegat
<br/>
e</td>
<td>Boolean</td>
<td>Flag that indicates if the role can be
<br/>
delegated to other users. For more
<br/>
information, see Delegating roles.
<br/>
Valid values:
<br/>
• true: The role can be delegated to other
<br/>
users.
<br/>
• false: The role can't be delegated to
<br/>
other users.
<br/>
Default: true</td>
    </tr>
<tr>
        <td>description</td>
<td>String</td>
<td>A description of what the role can access.</td>
    </tr>
<tr>
        <td>elevatedPrivi
<br/>
lege</td>
<td>Boolean</td>
<td>Flag that indicates whether manually
<br/>
accepting the responsibility of using
<br/>
the role before you can access the
<br/>
features of the role is required. For more
<br/>
information about elevated privileges, see
<br/>
Elevated privilege roles.
<br/>
Valid values:
<br/>
• true: You must manually accept the
<br/>
responsibility of using the role before you
<br/>
can access its features.
<br/>
• false: You don't need to manually
<br/>
accept the responsibility of using the
<br/>
role to access its features.</td>
    </tr>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.


---



servicenow  
Zurich Build or modify applications

Name
Type
Description

<table>
    <thead>
    <tr>
        <th></th>
        <th></th>
        <th>Default: false</th>
    </tr>
    </thead>
    <tr>
        <td>grantable</td>
<td>Boolean</td>
<td>Flag that indicates whether the role can
<br/>
be granted independently.
<br/>
Valid values:
<br/>
• true: The role can be granted
<br/>
independently.
<br/>
• false: The role can't be granted
<br/>
independently.
<br/>
Default: true</td>
    </tr>
<tr>
        <td>containsRole
<br/>
s</td>
<td>Array</td>
<td>The variable identifiers of other Role
<br/>
objects that this role contains.</td>
    </tr>
<tr>
        <td>scopedAdmi
<br/>
n</td>
<td>Boolean</td>
<td>Flag that indicates whether the role is
<br/>
an Application Administrator role. For
<br/>
general information about application
<br/>
administration roles, see Application
<br/>
administration.
<br/>
Valid values:
<br/>
• true: The role is an Application
<br/>
Administrator.
<br/>
• false: The role isn't an Application
<br/>
Administrator.
<br/>
Default: false</td>
    </tr>
<tr>
        <td>$meta</td>
<td>Object</td>
<td>Metadata for the application metadata.
<br/>
With the installMethod property, you can
<br/>
map the application metadata to an
<br/>
output directory that loads only in specific
<br/>
circumstances.</td>
    </tr>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---


servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
<pre>
$meta: {
  installMethod: 'String'
}
</pre>
Valid values for installMethod:

* demo: Outputs the application metadata to the metadata/unload.demo directory to be installed with the application when the **Load demo data** option is selected.

* first install: Outputs the application metadata to the metadata/unload directory to be installed only the first time an application is installed on an instance.
</td>
</tr>
</tbody>
</table>

**Example**

```javascript
import { Role } from "@servicenow/sdk/core";

const managerRole = Role({
  $id: Now.ID['manager_role'],
  name: 'x_snc_example.manager'
})

const adminRole = Role({
  $id: Now.ID['admin_role'],
  name: 'x_snc_example.admin',
  containsRoles: [managerRole]
})
```

# Script Action API - ServiceNow Fluent

The Script Action API defines script actions `[sysevent_script_action]` that run when an event occurs.

For general information about scheduled script executions, see [Script actions])(https://www.servicenow.com/docs/csh?topicname=r_ScriptActions&version=zurich&pubname=zurich-platform-administration).



---



servicenow  
Zurich Build or modify applications

# Related concepts

* ServiceNow Fluent

## ScriptAction object

Create a script action [`sysevent_script_action`] that performs a task when triggered by an event.

### Properties

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>$id</td>
<td>String or Number</td>
<td>
Required. A unique ID for the metadata object. When you build the application, this ID is hashed into a unique sys_id.<br><br>
Format: <code>Now.ID['String' or Number]</code>
</td>
</tr>
<tr>
<td>name</td>
<td>String</td>
<td>Required. A unique name for the script action.</td>
</tr>
<tr>
<td>script</td>
<td>Script</td>
<td>
Required. A server-side script that runs when triggered by an event. This property supports a function from a JavaScript module, a reference to another file in the application that contains a script, or inline JavaScript.<br><br>
Format:<br>
* For functions, use the name of a function, function expression, or default function exported from a JavaScript module and import it into the <code>.now.ts</code> file. For information about JavaScript modules, see JavaScript modules and third-party libraries.<br><br>
* To use text content from another file, refer to a file in the application using the following format: <code>Now.include('path/to/file')</code>.
</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

<table>
    <thead>
    <tr>
        <th>Name</th>
        <th>Type</th>
        <th>Description</th>
    </tr>
    </thead>
    <tr>
        <td></td>
<td></td>
<td>• To provide an inline script, use string literals
<br/>
or template literals for multiple lines of code:
<br/>
'Script' or `Script`.</td>
    </tr>
<tr>
        <td>eventNam
e</td>
<td>String</td>
<td>Required. The event that triggers the script
<br/>
action to run. For information about creating
<br/>
events, see Create an event.</td>
    </tr>
<tr>
        <td>active</td>
<td>Boolean</td>
<td>Flag that indicates whether the script action is
<br/>
enabled.
<br/>
Valid values:
<br/>
• true: The script action executes when
<br/>
triggered by the event.
<br/>
• false: The script action doesn't execute.
<br/>
Default: false</td>
    </tr>
<tr>
        <td>descriptio
<br/>
n</td>
<td>String</td>
<td>A description of the functionality and purpose
<br/>
of the script action.</td>
    </tr>
<tr>
        <td>order</td>
<td>Number</td>
<td>A number indicating the sequence in which
<br/>
the script action should run. If there are multiple
<br/>
script actions on a particular event, the script
<br/>
actions run in the order specified, from lowest
<br/>
to highest.
<br/>
Default: 100</td>
    </tr>
<tr>
        <td>conditionS
<br/>
cript</td>
<td>String</td>
<td>A JavaScript conditional statement that
<br/>
specifies the fields and values that must be true
<br/>
for the script to run.
<br/>
Note: Don't use this property if you
<br/>
include the condition statement with the
<br/>
script property.
<br/>
Format:</td>
    </tr>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---


Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
* To use text content from another file, refer to a file in the application using the following format: <code>Now.include('path/to/file')</code>.<br><br>
* To provide an inline script, use string literals or template literals for multiple lines of code: <code>'Script'</code> or <code>`Script`</code>.
</td>
</tr>
<tr>
<td>$meta</td>
<td>Object</td>
<td>
Metadata for the application metadata.<br>
With the installMethod property, you can map the application metadata to an output directory that loads only in specific circumstances.<br><br>

<pre><code>$meta: {
  installMethod: 'String'
}
</code></pre>

Valid values for installMethod:<br><br>

* <b>demo</b>: Outputs the application metadata to the metadata/unload.demo directory to be installed with the application when the <b>Load demo data</b> option is selected.<br><br>
* <b>first install</b>: Outputs the application metadata to the metadata/unload directory to be installed only the first time an application is installed on an instance.
</td>
</tr>
</tbody>
</table>

## Example

```javascript
import { ScriptAction } from '@servicenow/sdk/core'
import { insertIncident } from '../server/scripts.js'

ScriptAction({
  $id: Now.ID['sample-script-action'],
  name: 'SampleScriptAction',
  active: true,
  description: 'Insert an incident',
  script: insertIncident,
})
```



---



servicenow  
Zurich Build or modify applications

```
eventName: 'sample.event',
order: 100,
conditionScript: "gs.hasRole('my_role')"
})
```

The script property refers to a function from the scripts.js module. For example:

```javascript
import { GlideRecord } from '@servicenow/glide'

export const insertIncident = () => {
    var gr = new GlideRecord('incident')
    gr.initialize()
    gr.setValue('short_description', 'New incident from event')
    gr.insert()
}
```

## Script Include API - ServiceNow Fluent

The Script Include API defines script includes `[sys_script_include]` that store JavaScript functions and classes for use by server-side scripts.

> **Note:** For new scripts, use JavaScript modules instead of script includes when possible to support code reuse and using third-party libraries within a scoped application. For more information about JavaScript module support and limitations, see [JavaScript modules and third-party libraries])(https://www.servicenow.com/docs/bundle/zurich-application-development/page/build/servicenow-sdk/concept/javascript-modules-third-party-libraries.html).

For general information about script includes, see [Script includes])(https://www.servicenow.com/docs/csh?topicname=c_ScriptIncludes&version=zurich&pubname=zurich-api-reference).

Related concepts

* ServiceNow Fluent

### ScriptInclude object

Create a script include `[sys_script_include]` to define a server-side script that runs when called from other scripts.



---



servicenow  
Zurich Build or modify applications

# Properties

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>$id</td>
<td>String or Number</td>
<td>
Required. A unique ID for the metadata object. When you build the application, this ID is hashed into a unique sys_id.<br><br>
Format: <code>Now.ID['String' or Number]</code>
</td>
</tr>
<tr>
<td>name</td>
<td>String</td>
<td>
Required. The name of the script include. If you define a class, the name must match the name of the class, prototype, and type. If you use a classless (on demand) script include, the name must match the function name.
</td>
</tr>
<tr>
<td>script</td>
<td>Script</td>
<td>
Required. A server-side script to call from other scripts. The script must define a single JavaScript class or a global function. The class or function name must match the name property. This property supports inline JavaScript or a reference to another file in the application that contains a script.<br>
Format:<br><br>
* To use text content from another file, refer to a file in the application using the following format: <code>Now.include('path/to/file')</code>.<br><br>
* To provide an inline script, use string literals or template literals for multiple lines of code: <code>'Script'</code> or <code>`Script`</code>.
</td>
</tr>
<tr>
<td>apiName</td>
<td>String</td>
<td>
An internal name for the script include, which is used to call the script include from out-of-scope applications.<br><br>
Default: <code>&lt;scope&gt;.&lt;name&gt;</code>
</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>description</td>
<td>String</td>
<td>A description of the purpose and function of the script include.</td>
</tr>
<tr>
<td>clientCallable</td>
<td>Boolean</td>
<td>
Flag that indicates whether client-side scripts can call the script include using GlideAjax.<br><br>
The script include is available to client scripts, list/report filters, reference qualifiers, or if specified as part of the URL. Client callable script includes are invoked from GlideAjax and require users to satisfy an ACL associated with the script include.<br><br>
Valid values:<br>
* true: The script include is available to client-side scripts.<br>
* false: The script include isn't available to client-side scripts.<br><br>
Default: false
</td>
</tr>
<tr>
<td>mobileCallable</td>
<td>Boolean</td>
<td>
Flag that indicates whether the script include is available to client scripts called from mobile devices.<br>
Valid values:<br>
* true: The script include is available to client scripts called from mobile devices.<br>
* false: The script include isn't available to client scripts called from mobile devices.<br><br>
Default: false
</td>
</tr>
<tr>
<td>sandboxCallable</td>
<td>Boolean</td>
<td>
Flag that indicates whether the script include is available to scripts invoked from the script sandbox, such as a query condition.
</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
<strong>Important:</strong> Script includes should only be made available to the script sandbox if necessary.  
Valid values:  
* true: The script include is available to scripts invoked from the script sandbox.  
* false: The script include isn't available to scripts invoked from the script sandbox.  
Default: false
</td>
</tr>
<tr>
<td>callerAccess</td>
<td>String</td>
<td>
An option for how cross-scope access to the script include is permitted. For more information, see <a href="#">Restricted caller access privilege settings</a>.  
Valid values:  
* restriction: Calls to the script include must be manually approved. Access requests are tracked in the Restricted Caller Access table with a status of Requested.  
* tracking: Calls to the script include are automatically approved. Calls are tracked in the Restricted Caller Access table with a status of Allowed.
</td>
</tr>
<tr>
<td>accessibleFrom</td>
<td>String</td>
<td>
Specifies which applications can access the script include.  
Valid values:  
* public: All application scopes can call the script include.
</td>
</tr>
</tbody>
</table>



---



Zurich Build or modify applications

Name
Type
Description

<table>
    <thead>
    <tr>
        <th></th>
        <th></th>
        <th colspan="2">• package_private: The script include can only
<br/>
be called from the application scope that it's
<br/>
within.
<br/>
Default: package_private</th>
    </tr>
    </thead>
    <tr>
        <td>active</td>
<td>Boolean</td>
        <td colspan="2">Flag that indicates whether the script include is
<br/>
enabled.
<br/>
Valid values:
<br/>
• true: The script include is callable.
<br/>
• false: The script include isn't callable.
<br/>
Default: true</td>
    </tr>
<tr>
        <td></td>
<td></td>
        <td colspan="2">Metadata for the application metadata.
<br/>
With the installMethod property, you can
<br/>
map the application metadata to an
<br/>
output directory that loads only in specific
<br/>
circumstances.</td>
    </tr>
<tr>
        <td rowspan="2">$meta</td>
        <td rowspan="2">Object</td>
<td>$meta: {
<br/>
installMethod: 'String'
<br/>
}</td>
    </tr>
</table>

Valid values for installMethod:

* demo: Outputs the application metadata to the metadata/unload.demo directory to be installed with the application when the Load demo data option is selected.
* first install: Outputs the application metadata to the metadata/unload directory to be installed only the first time an application is installed on an instance.



---



Zurich Build or modify applications

# Example

In the following example, the script include uses a script from the SampleClass.server.js file.

```javascript
import { ScriptInclude } from '@servicenow/sdk/core';

ScriptInclude({
    $id: Now.ID['sample-script-include'],
    name: 'SampleScriptInclude',
    script: Now.include("./SampleClass.server.js"),
    description: 'some description',
    apiName: 'x_scope.SampleScriptInclude',
    callerAccess: 'tracking',
    clientCallable: true,
    mobileCallable: true,
    sandboxCallable: true,
    accessibleFrom: 'public',
    active: true,
})
```

## Scripted REST API - ServiceNow Fluent

The Scripted REST API defines the endpoints, query parameters, and headers for a scripted REST service `[sys_ws_definition]`.

For general information about scripted REST services, see [Scripted REST APIs])(https://www.servicenow.com/docs/csh?topicname=c_CustomWebServices&version=zurich&pubname=zurich-api-reference).

Related concepts

* ServiceNow Fluent

### RestApi object

Create a scripted REST API `[sys_ws_definition]` to define web service endpoints.



---



Zurich Build or modify applications

# Properties

Name
Type
Description

<table>
    <thead>
    <tr>
        <th>$id</th>
        <th>String or
Number</th>
        <th>Required. A unique ID for the metadata
<br/>
object. When you build the application,
<br/>
this ID is hashed into a unique sys_id.
<br/>
Format: Now.ID['String' or Number]</th>
    </tr>
    </thead>
    <tr>
        <td>name</td>
<td>String</td>
<td>Required. The name of the API, which is
<br/>
used in the API documentation.</td>
    </tr>
<tr>
        <td>serviceId</td>
<td>String</td>
<td>Required. The API identifier used to
<br/>
distinguish this API in URI paths. It must be
<br/>
unique within the API namespace.</td>
    </tr>
<tr>
        <td>active</td>
<td>Boolean</td>
<td>Flag that indicates whether the API can
<br/>
serve requests.
<br/>
Valid values:
<br/>
• true: The API can serve requests.
<br/>
• false: The API can't serve requests.
<br/>
Default: true</td>
    </tr>
<tr>
        <td>shortDescript
<br/>
ion</td>
<td>String</td>
<td>A brief description of the API, which is
<br/>
used in the API documentation.</td>
    </tr>
<tr>
        <td>consumes</td>
<td>String</td>
<td>A list of media types that resources of the
<br/>
API can consume.
<br/>
Default: application/json,application/
<br/>
xml,text/xml</td>
    </tr>
<tr>
        <td>docLink</td>
<td>String</td>
<td>A URL that links to static documentation
<br/>
about the API.</td>
    </tr>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



servicenow  
Zurich Build or modify applications

Name
Type
Description

<table>
    <thead>
    <tr>
        <th>enforceAcl</th>
        <th>Array</th>
        <th>A list of variable identifiers of ACL objects
<br/>
or sys_ids of ACLs to enforce when
<br/>
accessing resources [sys_security_acl]. For
<br/>
more information, see Access Control List
<br/>
API - ServiceNow Fluent.
<br/>
To not enforce ACLs, set this property to
<br/>
an empty array ([]).
<br/>
Default: Scripted REST External Default</th>
    </tr>
    </thead>
    <tr>
        <td>produces</td>
<td>String</td>
<td>A list of media types that resources of the
<br/>
API can produce.
<br/>
Default: application/json,application/
<br/>
xml,text/xml</td>
    </tr>
<tr>
        <td>routes</td>
<td>Array</td>
<td>The resources [sys_ws_operation] for the
<br/>
API. For more information, see routes
<br/>
object.</td>
    </tr>
<tr>
        <td>policy</td>
<td>String</td>
<td>The policy for how application files are
<br/>
protected when downloaded or installed.
<br/>
Valid values:
<br/>
• read: Files are viewable only.
<br/>
• protected: Users with password
<br/>
permissions can edit the files.</td>
    </tr>
<tr>
        <td>versions</td>
<td>Array</td>
<td>A list of versions [sys_ws_version] for the
<br/>
API. For more information, see versions
<br/>
object.
<br/>
Specifying versions allows you to manage
<br/>
different versions of an API and their</td>
    </tr>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---


Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>statuses, such as whether they are active, the default version, or deprecated.</td>
</tr>
<tr>
<td rowspan="2">$meta</td>
<td rowspan="2">Object</td>
<td>
Metadata for the application metadata. With the installMethod property, you can map the application metadata to an output directory that loads only in specific circumstances.
<pre><code>$meta: {
  installMethod: 'String'
}
</code></pre>
Valid values for installMethod:
<ul>
<li><b>demo</b>: Outputs the application metadata to the metadata/unload.demo directory to be installed with the application when the <b>Load demo data</b> option is selected.</li>
<li><b>first install</b>: Outputs the application metadata to the metadata/unload directory to be installed only the first time an application is installed on an instance.</li>
</ul>
</td>
</tr>
</tbody>
</table>

### Example

```javascript
import { RestApi } from '@servicenow/sdk/core'
import { process } from '../server/handler.js'

RestApi({
  $id: Now.ID['rest1'],
  name: 'customAPI',
  serviceId: 'custom_api',
  consumes: 'application/json',
  routes: [
    {
      $id: Now.ID['route1'],
      path: '/home/{id}',
```



---



servicenow  
Zurich Build or modify applications

```javascript
script: process,
parameters:  [{ $id: Now.ID['param1'], name: 'n_param' }],
headers: [{ $id: Now.ID['header1'], name: 'n_token' }],
enforceAcl: [acl],
version: 1,
},
],
enforceAcl: [acl],
versions: [
  {
    $id: Now.ID['v1'],
    version: 1,
  },
],
})
```

The ACL referenced is defined using the ACL object:

```javascript
import { Acl } from "@servicenow/sdk/core";

const acl = Acl({
  name: 'My random ACL',
  type: 'rest_endpoint',
  script: `answer = (Math.random() > 0.5)`,
  active: true,
  adminOverrides: false,
  operations: ['execute'],
})
```

### routes object

Create a scripted REST resource `[sys_ws_operation]` to define the HTTP method, the processing script, and to override settings from the parent service.

Use the routes object within the RestApi object.



---


Zurich Build or modify applications

# Properties

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>$id</td>
<td>String or Number</td>
<td>
Required. A unique ID for the metadata object. When you build the application, this ID is hashed into a unique sys_id.<br><br>
Format: <code>Now.ID['String' or Number]</code>
</td>
</tr>
<tr>
<td>name</td>
<td>String</td>
<td>
The name of the API resource, which is used in the API documentation.<br><br>
Default: the value of the path property
</td>
</tr>
<tr>
<td>script</td>
<td>Script</td>
<td>
Required. The custom script defines how the operation parses and responds to requests. This property supports a function from a JavaScript module, a reference to another file in the application that contains a script, or inline JavaScript.<br>
Format:<br><br>
* For functions, use the name of a function, function expression, or default function exported from a JavaScript module and import it into the .now.ts file. For information about JavaScript modules, see <a href="https://developer.servicenow.com">JavaScript modules and third-party libraries</a>.<br><br>
* To use text content from another file, refer to a file in the application using the following format: <code>Now.include('path/to/file')</code>.<br><br>
* To provide an inline script, use string literals or template literals for multiple lines of code: <code>'Script'</code> or <code>`Script`</code>.
</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

<table>
    <thead>
    <tr>
        <th>Name</th>
        <th>Type</th>
        <th>Description</th>
    </tr>
    </thead>
    <tr>
        <td>parameters</td>
<td>Array</td>
<td>A list of query parameters
<br/>
[sys_ws_query_parameter] for the route.
<br/>
For more information, see parameters and
<br/>
headers objects.</td>
    </tr>
<tr>
        <td>headers</td>
<td>Array</td>
<td>A list of headers [sys_ws_header] for
<br/>
the route. For more information, see
<br/>
parameters and headers objects.</td>
    </tr>
<tr>
        <td>active</td>
<td>Boolean</td>
<td>Flag that indicates whether the resource is
<br/>
used.
<br/>
Valid values:
<br/>
• true: The resource is used.
<br/>
• false: The resource isn't used.
<br/>
Default: true</td>
    </tr>
<tr>
        <td>path</td>
<td>String</td>
<td>The path of the resource relative to
<br/>
the base API path. The relative URI can
<br/>
contain path parameters such as '/abc/
<br/>
{id}'.
<br/>
Default: /</td>
    </tr>
<tr>
        <td>shortDescript
<br/>
ion</td>
<td>String</td>
<td>A brief description of the resource, which
<br/>
is used in the API documentation.</td>
    </tr>
<tr>
        <td>consumes</td>
<td>String</td>
<td>A list of media types that the resource can
<br/>
consume.
<br/>
This property can be overridden with the
<br/>
PUT, PATCH, or POST methods.
<br/>
Default: The value of the consumes
<br/>
property in the RestApi object</td>
    </tr>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>enforceAcl</td>
<td>Array</td>
<td>
A list of variable identifiers of ACL objects or sys_ids of ACLs to enforce when accessing resources [sys_security_acl]. For more information, see <a href="https://developer.servicenow.com/dev.do#!/reference/api/rome/rest/c_RESTAccessControlListAPI">Access Control List API - ServiceNow Fluent</a>.<br><br>
To not enforce ACLs, set this property to an empty array ([]).<br><br>
Default: Scripted REST External Default
</td>
</tr>
<tr>
<td>produces</td>
<td>String</td>
<td>
A list of media types that the resource can produce.<br><br>
Default: The value of the produces property in the RestApi object
</td>
</tr>
<tr>
<td>requestExample</td>
<td>String</td>
<td>
A valid sample request body payload for the resource, which is used in the API documentation.
</td>
</tr>
<tr>
<td>method</td>
<td>String</td>
<td>
The HTTP method that the resource implements.<br><br>
Valid values: GET, POST, PUT, PATCH, DELETE<br><br>
Default: GET
</td>
</tr>
<tr>
<td>authorization</td>
<td>Boolean</td>
<td>
Flag that indicates whether users must be authenticated to access the resource. Valid values:<br><br>
* true: Users must be authenticated to access the resource.<br>
* false: Authentication isn't required to access the resource.
</td>
</tr>
</tbody>
</table>



---



Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>Default: true</td>
</tr>
<tr>
<td>authentication</td>
<td>Boolean</td>
<td>
Flag that indicates whether ACLs are enforced when accessing the resource.  
Valid values:  
* true: ACLs are enforced when accessing the resource.  
* false: ACLs aren't enforced when accessing the resource.  

Default: true
</td>
</tr>
<tr>
<td>internalRole</td>
<td>Boolean</td>
<td>
Flag that indicates whether the route requires the snc_internal role.  

This property is supported only if the Explicit Roles plugin (com.glide.explicit_roles) is enabled.  

Valid values:  
* true: The route requires the snc_internal role.  
* false: The route doesn't require the snc_internal role.  

Default: true
</td>
</tr>
<tr>
<td>policy</td>
<td>String</td>
<td>
The policy for how application files are protected when downloaded or installed.  
Valid values:  
* read: Files are viewable only.
</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

Name
Type
Description

<table>
    <thead>
    <tr>
        <th></th>
        <th></th>
        <th colspan="2">• protected: Users with password
<br/>
permissions can edit the files.</th>
    </tr>
    </thead>
    <tr>
        <td>version</td>
<td>Number</td>
        <td colspan="2">The version of the API.
<br/>
This property is required if the versions
<br/>
property is used in the RestApi object.
<br/>
The version specified with this property is
<br/>
used to automatically generate a URI with
<br/>
a version, such as /api/management/v1/
<br/>
table/{tableName}. Version numbers
<br/>
identify the endpoint version that a URI
<br/>
accesses. By specifying a version number,
<br/>
you can test and deploy changes without
<br/>
impacting existing integrations.</td>
    </tr>
<tr>
        <td></td>
<td></td>
        <td colspan="2">Metadata for the application metadata.
<br/>
With the installMethod property, you can
<br/>
map the application metadata to an
<br/>
output directory that loads only in specific
<br/>
circumstances.</td>
    </tr>
<tr>
        <td rowspan="2">$meta</td>
        <td rowspan="2">Object</td>
<td>$meta: {
<br/>
installMethod: 'String'
<br/>
}</td>
    </tr>
</table>

Valid values for installMethod:

* demo: Outputs the application metadata to the metadata/unload.demo directory to be installed with the application when the Load demo data option is selected.
* first install: Outputs the application metadata to the metadata/unload directory to be installed only the first time an application is installed on an instance.

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement  
ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



Zurich Build or modify applications

# Example

```yaml
routes: [
  {
    $id: Now.ID['route1'],
    path: '/home/{id}',
    script: process,
    parameters: [{ $id: Now.ID['param1'], name: 'n_param' }],
    headers: [{ $id: Now.ID['header1'], name: 'n_token' }],
    enforceAcl: [acl],
    version: 1,
  },
]
```

# parameters and headers objects

Create query parameters `[sys_ws_query_parameter]` and headers `[sys_ws_header]` for routes in a scripted REST API. Query parameters control what values a requesting user can pass in the request URI. Headers specify what the API accepts and can respond with.

Use the parameters and headers objects within the routes object.

## Properties

<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Type</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>$id</td>
<td>String or Number</td>
<td>
        Required. A unique ID for the metadata object. When you build the application, this ID is hashed into a unique sys_id.<br>
        Format: <code>Now.ID['String' or Number]</code>
      </td>
    </tr>
<tr>
      <td>name</td>
<td>String</td>
<td>Required. The name of the parameter or header, which is used in the API documentation.</td>
    </tr>
<tr>
      <td>required</td>
<td>Boolean</td>
<td>Flag that indicates whether the parameter or header is required.<br>Valid values:</td>
    </tr>
  </tbody>
</table>



---



servicenow  
Zurich Build or modify applications

Name
Type
Description

<table>
    <tr>
        <td></td>
<td></td>
        <td colspan="2">• true: The parameter or header is
<br/>
required.
<br/>
• false: The parameter or header isn't
<br/>
required.
<br/>
Default: false</td>
    </tr>
<tr>
        <td>exampleVal
<br/>
ue</td>
<td>String</td>
        <td colspan="2">An example of a valid value for the
<br/>
parameter or header, which is used in the
<br/>
API documentation.</td>
    </tr>
<tr>
        <td>shortDescript
<br/>
ion</td>
<td>String</td>
        <td colspan="2">A brief description of the parameter
<br/>
or header, which is used in the API
<br/>
documentation.</td>
    </tr>
<tr>
        <td></td>
<td></td>
        <td colspan="2">Metadata for the application metadata.
<br/>
With the installMethod property, you can
<br/>
map the application metadata to an
<br/>
output directory that loads only in specific
<br/>
circumstances.</td>
    </tr>
<tr>
        <td rowspan="2">$meta</td>
        <td rowspan="2">Object</td>
<td>$meta: {
<br/>
installMethod: 'String'
<br/>
}</td>
    </tr>
</table>

Valid values for installMethod:

* demo: Outputs the application metadata to the metadata/unload.demo directory to be installed with the application when the Load demo data option is selected.
* first install: Outputs the application metadata to the metadata/unload directory to be installed only the first time an application is installed on an instance.

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement  
ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---


Zurich Build or modify applications

# Example

``` 
parameters:  [{  $id: Now.ID['param1'],          name: 'n_param'     }]
,
headers: [{  $id: Now.ID['header1'],  name: 'n_token' }],
```

# versions object

Create versions for a scripted REST API `[sys_ws_version]` to define web service endpoints.

Use the versions object within the RestApi object.

### Properties

Name
Type
Description

<table>
    <thead>
    <tr>
        <th>$id</th>
        <th>String or
Number</th>
        <th>Required. A unique ID for the metadata
<br/>
object. When you build the application,
<br/>
this ID is hashed into a unique sys_id.
<br/>
Format: Now.ID['String' or Number]</th>
    </tr>
    </thead>
    <tr>
        <td>version</td>
<td>Number</td>
<td>Required. A version of the REST API.</td>
    </tr>
<tr>
        <td>active</td>
<td>Boolean</td>
<td>Flag that indicates whether the version of
<br/>
the REST API can serve requests.
<br/>
Valid values:
<br/>
• true: The version of the API can serve
<br/>
requests.
<br/>
• false: The version of the API can't serve
<br/>
requests.
<br/>
Default: true</td>
    </tr>
<tr>
        <td>deprecated</td>
<td>Boolean</td>
<td>Flag that indicates whether the version
<br/>
of the REST API is deprecated. Resources
<br/>
belonging to deprecated versions can</td>
    </tr>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



Zurich Build or modify applications

Name
Type
Description

<table>
    <thead>
    <tr>
        <th></th>
        <th></th>
        <th colspan="2">serve requests, but are identified as
<br/>
deprecated in documentation.
<br/>
Valid values:
<br/>
• true: The version of the API is identified as
<br/>
deprecated.
<br/>
• false: The version of the API isn't
<br/>
identified as deprecated.
<br/>
Default: false</th>
    </tr>
    </thead>
    <tr>
        <td>shortDescript
<br/>
ion</td>
<td>String</td>
        <td colspan="2">A brief description of the version of
<br/>
the REST API, which appears in the API
<br/>
documentation.</td>
    </tr>
<tr>
        <td>isDefault</td>
<td>Boolean</td>
        <td colspan="2">Flag that indicates whether the version of
<br/>
the REST API is the default version. Clients
<br/>
can access the default version using
<br/>
either the versioned or non-versioned URI
<br/>
path.
<br/>
Valid values:
<br/>
• true: The version of the API is the default
<br/>
version.
<br/>
• false: The version of the API isn't the
<br/>
default version.
<br/>
Default: false</td>
    </tr>
<tr>
        <td rowspan="2">$meta</td>
        <td rowspan="2">Object</td>
        <td rowspan="2"></td>
<td>Metadata for the application metadata.
<br/>
With the installMethod property, you can
<br/>
map the application metadata to an
<br/>
output directory that loads only in specific
<br/>
circumstances.</td>
    </tr>
<tr>
        <td>$meta: {
<br/>
installMethod: 'String'
<br/>
}</td>
    </tr>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
Valid values for installMethod:<br><br>
* demo: Outputs the application metadata to the metadata/unload.demo directory to be installed with the application when the **Load demo data** option is selected.<br><br>
* first install: Outputs the application metadata to the metadata/unload directory to be installed only the first time an application is installed on an instance.
</td>
</tr>
</tbody>
</table>

**Example**

```plaintext
versions: [
  {
    $id: Now.ID['v1'],
    version: 1,
  },
],
```

# Service Portal API - ServiceNow Fluent

The Service Portal API defines custom widgets `[sp_widget]` for portal pages.

For general information about portals, see [Service Portal])(https://www.servicenow.com/docs/csh?topicname=c_ServicePortal&version=zurich&pubname=zurich-platform-user-interface).

Related concepts

* ServiceNow Fluent

**SPWidget object**

Create a custom widget `[sp_widget]` to include on a portal page.

For more information about creating custom widgets, see [Developing custom widgets])(https://www.servicenow.com/docs/csh?topicname=widget-dev-guide&version=zurich&pubname=zurich-platform-user-interface).



---


Zurich Build or modify applications

# Properties

Name
Type
Description

<table>
    <thead>
    <tr>
        <th>$id</th>
        <th>String or
Number</th>
        <th>Required. A unique ID for the metadata
<br/>
object. When you build the application,
<br/>
this ID is hashed into a unique sys_id.
<br/>
Format: Now.ID['String' or Number]</th>
    </tr>
    </thead>
    <tr>
        <td>name</td>
<td>String</td>
<td>Required. A name for the widget.</td>
    </tr>
<tr>
        <td>category</td>
<td>String</td>
<td>The type of widget.
<br/>
Valid values:
<br/>
• standard
<br/>
• otherApplications
<br/>
• custom
<br/>
• sample
<br/>
• knowledgeBase
<br/>
• servicePortal
<br/>
• serviceCatalog
<br/>
Default: custom</td>
    </tr>
<tr>
        <td>clientScript</td>
<td>Script</td>
<td>A client-side script that defines the
<br/>
AngularJS controller. This property supports
<br/>
inline JavaScript or a reference to another
<br/>
file in the application that contains a
<br/>
script.
<br/>
Format:
<br/>
• To use text content from another
<br/>
file, refer to a file in the
<br/>
application using the following format:
<br/>
Now.include('path/to/file').</td>
    </tr>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.


---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
* To provide an inline script, use string literals or template literals for multiple lines of code: `Script` or `Script`.

Default:
<pre>
api.controller=function() { /* widget controller */ var c = this;};
</pre>
</td>
</tr>
<tr>
<td>serverScript</td>
<td>Script</td>
<td>
A server-side script that sets the initial widget state, sends data to the widget's client script using the data object, or runs server-side queries. This property supports inline JavaScript or a reference to another file in the application that contains a script.  
Format:

* To use text content from another file, refer to a file in the application using the following format:  
`Now.include('path/to/file')`.

* To provide an inline script, use string literals or template literals for multiple lines of code: `Script` or `Script`.

Default:
<pre>
(function () { /* populate the 'data' object */ /* e.g., data.table = $sp.getValue('table'); */ })();
</pre>
</td>
</tr>
<tr>
<td>controllerAs</td>
<td>String</td>
<td>
A variable for a reference to the controller in the directive's scope. The client script accesses the server data object using the `c.data` variable by default.

Default: `c`
</td>
</tr>
</tbody>
</table>



---


Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>htmlTemplate</td>
<td>String</td>
<td>
The body HTML code that defines what is rendered when the page is shown. It can contain either static XHTML, dynamically generated content defined as Jelly, or call script includes and UI Macros. This property supports a reference to another file in the application that contains HTML or inline HTML.  
Format:  
* To use text content from another file, refer to a file in the application using the following format:  
`Now.include('path/to/file')`.  
* To provide inline HTML, use string literals or template literals for multiple lines of code: `'HTML'` or `` `HTML` ``.  

Default:  
```html
<div><!-- your widget template --></div>
```
</td>
</tr>
<tr>
<td>customCss</td>
<td>String</td>
<td>
The CSS or SCSS that defines the widget style. This property supports a reference to another file in the application that contains CSS or inline CSS.  
Format:  
* To use text content from another file, refer to a file in the application using the following format:  
`Now.include('path/to/file')`.  
* To provide inline CSS, use string literals or template literals for multiple lines of code: `'CSS'` or `` `CSS` ``.
</td>
</tr>
<tr>
<td>dataTable</td>
<td>String</td>
<td>
The table in which to store widget instance options. To define a custom
</td>
</tr>
</tbody>
</table>



---



Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
option schema, you can add fields to a table that extends the Widget Instance [sp_instance] table and set your widget to use the extension table as a data source. For more information, see <a href="https://docs.servicenow.com/bundle/fluorine-servicenow-platform/page/build/service-portal/concept/sp-widget-option-schema.html#store-instance-options-in-a-table">Store instance options in a table</a>.<br/><br/>
Default: sp_instance
</td>
</tr>
<tr>
<td>demoData</td>
<td>String or Object</td>
<td>
Data that demonstrates the widget functionality. This property supports inline strings, a reference to another file in the application that contains JSON, or inline JSON serializable objects.<br/>
Format:<br/>
<ul>
<li>To use text content from another file, refer to a file in the application using the following format: <code>Now.include('path/to/file')</code>.</li>
<li>To provide inline JSON, use an object with key and value pairs: { key: value }.</li>
</ul>
</td>
</tr>
<tr>
<td>description</td>
<td>String</td>
<td>A description of the widget and its purpose.</td>
</tr>
<tr>
<td>docs</td>
<td>Reference</td>
<td>
The variable identifier of the Service Portal documentation [sp_documentation] that provides additional information about the widget and its purpose.<br/><br/>
To define Service Portal documentation, see <a href="https://developer.servicenow.com/dev.do#!/reference/api/fluency/record-api">Record API - ServiceNow Fluent</a>.
</td>
</tr>
<tr>
<td>fields</td>
<td>Array</td>
<td>A list of column names from the data table to use in the widget option schema.</td>
</tr>
</tbody>
</table>



---



Zurich Build or modify applications

Name
Type
Description

<table>
    <thead>
    <tr>
        <th>hasPreview</th>
        <th>Boolean</th>
        <th colspan="2">Flag that indicates whether you can
<br/>
preview the widget from the Widget
<br/>
Editor.
<br/>
Valid values:
<br/>
• true: You can preview the widget from
<br/>
the Widget Editor.
<br/>
• false: You can't preview the widget from
<br/>
the Widget Editor.
<br/>
Default: false</th>
    </tr>
    </thead>
    <tr>
        <td>id</td>
<td>String</td>
        <td colspan="2">A unique ID for the widget. The ID can't
contain spaces.</td>
    </tr>
<tr>
        <td rowspan="3">linkScript</td>
        <td rowspan="3">Script</td>
        <td colspan="2">A link function that uses AngularJS
<br/>
to directly manipulate the DOM. This
<br/>
property supports inline JavaScript or a
<br/>
reference to another file in the application
<br/>
that contains a script.
<br/>
Format:
<br/>
• To use text content from another
<br/>
file, refer to a file in the
<br/>
application using the following format:
<br/>
Now.include('path/to/file').
<br/>
• To provide an inline script, use string
<br/>
literals or template literals for multiple
<br/>
lines of code: 'Script' or `Script`.
<br/>
Default:</td>
    </tr>
<tr>
        <td>function link(scope, element, at
<br/>
trs, controller) { }</td>
    </tr>
<tr>
        <td>roles</td>
<td>Array</td>
        <td colspan="2">A list of variable identifiers of Role objects
<br/>
or names of roles that can access the</td>
    </tr>
</table>

©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the
United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are
associated.



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>widget. For more information, see <a href="#">Role API - ServiceNow Fluent</a>.</td>
</tr>
<tr>
<td>optionSchema</td>
<td>Array</td>
<td>
A list of parameters that a Service Portal administrator (sp_admin) can configure for a widget instance. The widget option schema supports reusing a widget and uniquely configuring instances of the widget on different pages. For more information, see <a href="#">Widget option schema</a>.<br/><br/>
<pre>
optionSchema: [
  {
    name: 'String',
    label: 'String',
    section: 'String',
    type: 'String',
    defaultValue: 'String',
    hint: 'String'
  },
  ...
]
</pre>
<ul>
<li><b>name:</b> Required. The name of the parameter.</li>
<li><b>label:</b> Required. A label for the parameter that appears in the widget instance options.</li>
<li><b>section:</b> Required. The section of the widget instance options in which the parameter appears. Valid values:
  <ul>
  <li>data</li>
  <li>behavior</li>
  <li>documentation</li>
  <li>presentation</li>
  </ul>
</li>
</ul>
</td>
</tr>
</tbody>
</table>



---


Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
<ul>
<li>other</li>
<li>type: Required. The data type of the parameter.  
Valid values:
  <ul>
  <li>string</li>
  <li>boolean</li>
  <li>integer</li>
  <li>reference</li>
  <li>choice</li>
  <li>fieldList</li>
  <li>fieldName</li>
  <li>glideList</li>
  <li>glyphIcon</li>
  </ul>
</li>
<li>defaultValue: The default value of the parameter.</li>
<li>hint: A short description of the parameter that displays as tooltip when hovering over it.</li>
</ul>
</td>
</tr>
<tr>
<td>public</td>
<td>Boolean</td>
<td>
Flag that indicates whether the widget is available to unauthenticated users.  
Valid values:
<ul>
<li>true: Unauthenticated users can access the widget.</li>
<li>false: Only authenticated users can access the widget.</li>
</ul>
</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>Default: false</td>
</tr>
<tr>
<td>dependencies</td>
<td>Array</td>
<td>
A list of variable identifiers of SPWidgetDependency objects or names or sys_ids of dependencies for the widget. For more information, see <a href="#">SPWidgetDependency object</a>.
</td>
</tr>
<tr>
<td>angularProviders</td>
<td>Array</td>
<td>
A list of variable identifiers of SPAngularProvider objects or names or sys_ids of Angular providers for the widget. For more information, see <a href="#">SPAngularProvider object</a>.
</td>
</tr>
<tr>
<td>templates</td>
<td>Array</td>
<td>
A list of Angular ng-templates [sp_ng_template] to associate with the widget. Angular ng-templates contain content that is rendered only when you instruct it to render.  
<pre>
templates: [
  {
    $id: Now.ID['String' or Number]
    id: 'String'
    htmlTemplate: 'HTML' or `HTML`
  },
  ...
]
</pre>

* <code>$id</code>: Required. A unique ID for the metadata object. When you build the application, this ID is hashed into a unique sys_id.  
  Format: <code>Now.ID['String' or Number]</code>

* <code>id</code>: Required. The ID of the Angular ng-template.
</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
* htmlTemplate: Required. The HTML template content. This property supports a reference to another file in the application that contains HTML or inline HTML.
</td>
</tr>
<tr>
<td>$meta</td>
<td>Object</td>
<td>
Metadata for the application metadata. With the installMethod property, you can map the application metadata to an output directory that loads only in specific circumstances.  
<pre>
$meta: {
  installMethod: 'String'
}
</pre>
Valid values for installMethod:  
* demo: Outputs the application metadata to the metadata/unload.demo directory to be installed with the application when the **Load demo data** option is selected.  
* first install: Outputs the application metadata to the metadata/unload directory to be installed only the first time an application is installed on an instance.
</td>
</tr>
</tbody>
</table>

## Example

```javascript
import { SPWidget } from '@servicenow/sdk/core'

SPWidget({
  $id: 'my_simple_widget',
  name: 'My Simple Widget',
  category: 'knowledgeBase',
  clientScript: Now.include('./client.js'),
  serverScript: Now.include('./server.js'),
  controllerAs: '$ctrl',
})
```



---



servicenow  
Zurich Build or modify applications

```javascript
customCss: Now.include('./custom_css.css'),
dataTable: 'sp_instance',
demoData: { message: 'Hello, World!' },
description: 'This is a test widget',
docs: widgetDoc,
htmlTemplate: Now.include('./template.html'),
fields: ['color', 'class_name'],
hasPreview: true,
id: 'my-simple-widget',
linkScript: Now.include('./link.client.js'),
optionSchema: [
    {
        name: 'my_option',
        label: 'My Option',
        type: 'string',
        section: 'behavior'
    }
],
roles: [manager, 'admin'],
})
```

## SPAngularProvider object

Create an Angular Provider `[sp_angular_provider]` to reuse components in multiple widgets and improve portal performance.

### Properties

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>$id</td>
<td>String or Number</td>
<td>
Required. A unique ID for the metadata object. When you build the application, this ID is hashed into a unique sys_id.<br/>
Format: <code>Now.ID['String' or Number]</code>
</td>
</tr>
<tr>
<td>name</td>
<td>String</td>
<td>Required. A name for the Angular provider.</td>
</tr>
<tr>
<td>clientScript</td>
<td>Script</td>
<td>A client-side script to reuse in widgets. This property supports inline JavaScript or a</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

Name
Type
Description

<table>
    <thead>
    <tr>
        <th></th>
        <th></th>
        <th colspan="2">reference to another file in the application
<br/>
that contains a script.
<br/>
Format:</th>
    </tr>
    </thead>
    <tr>
        <td></td>
<td></td>
        <td colspan="2">• To use text content from another
<br/>
file, refer to a file in the
<br/>
application using the following format:
<br/>
Now.include('path/to/file').
<br/>
• To provide an inline script, use string
<br/>
literals or template literals for multiple
<br/>
lines of code: 'Script' or `Script`.</td>
    </tr>
<tr>
        <td>type</td>
<td>String</td>
        <td colspan="2">The type of Angular provider.
<br/>
Valid values:
<br/>
• directive
<br/>
• factory
<br/>
• service
<br/>
Default: directive</td>
    </tr>
<tr>
        <td>requires</td>
<td>Array</td>
        <td colspan="2">A list of variable identifiers of other
<br/>
SPAngularProvider objects or names or
<br/>
sys_ids of Angular providers.</td>
    </tr>
<tr>
        <td rowspan="2">$meta</td>
        <td rowspan="2">Object</td>
        <td rowspan="2"></td>
<td>Metadata for the application metadata.
<br/>
With the installMethod property, you can
<br/>
map the application metadata to an
<br/>
output directory that loads only in specific
<br/>
circumstances.</td>
    </tr>
<tr>
        <td>$meta: {
<br/>
installMethod: 'String'
<br/>
}</td>
    </tr>
<tr>
        <td></td>
<td></td>
        <td colspan="2">Valid values for installMethod:</td>
    </tr>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
* demo: Outputs the application metadata to the metadata/unload.demo directory to be installed with the application when the **Load demo data** option is selected.  
* first install: Outputs the application metadata to the metadata/unload directory to be installed only the first time an application is installed on an instance.
</td>
</tr>
</tbody>
</table>

## Example

```javascript
import { SPAngularProvider } from '@servicenow/sdk/core'
const OTHER_ANGULAR_PROVIDER = 'd11f285fe069e1f119b44bd05c0770aa'

SPAngularProvider({
  $id: 'my_angular_provider',
  name: 'my_angular_provider',
  clientScript: Now.include('my_angular_provider.client.js'),
  type: 'directive',
  requires: [OTHER_ANGULAR_PROVIDER]
})
```

## SPWidgetDependency object

Create a widget dependency `[sp_dependency]` to link JavaScript and CSS files to widgets and use third-party libraries, external style sheets, or Angular modules.

Dependencies are loaded asynchronously from the server when needed. Widgets can have as many or as few dependencies as needed. However, the more you add, the more content a widget must download to render on the page. Keep dependencies as small as possible for more efficient load times. For more information, see [Create a widget dependency])(https://www.servicenow.com/docs/csh?topicname=widget-dependencies&version=zurich&pubname=zurich-platform-user-interface).



---



Zurich Build or modify applications

# Properties

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>$id</td>
<td>String or Number</td>
<td>
Required. A unique ID for the metadata object. When you build the application, this ID is hashed into a unique sys_id.<br><br>
Format: <code>Now.ID['String' or Number]</code>
</td>
</tr>
<tr>
<td>name</td>
<td>String</td>
<td>Required. The name of the widget dependency.</td>
</tr>
<tr>
<td>angularModuleName</td>
<td>String</td>
<td>The name of the Angular module to load if the JS include is an Angular module.</td>
</tr>
<tr>
<td>includeOnPageLoad</td>
<td>Boolean</td>
<td>
Flag that indicates when the dependency loads on a page.<br>
Valid values:<br><br>
* true: The dependency loads with the initial page load.<br>
* false: The dependency loads only when the linked widget is loaded on a page.<br><br>
Default: false
</td>
</tr>
<tr>
<td>cssIncludes</td>
<td>Array</td>
<td>
A list of variable identifiers of CssInclude objects or sys_ids of CSS includes and their order. For more information, see <a href="#">CssInclude object</a>.<br><br>
<pre>
cssIncludes: [
  {
    order: Number,
    include: 'String' or Reference,
  },
  ...
]
</pre>
</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

Name
Type
Description

<table>
    <thead>
    <tr>
        <th rowspan="2">jsIncludes</th>
        <th rowspan="2">Array</th>
        <th rowspan="2"></th>
        <th>A list variable identifiers of JsInclude
<br/>
objects or sys_ids of JS includes and their
<br/>
order. For more information, see JsInclude
<br/>
object.</th>
    </tr>
<tr>
        <th>jsIncludes: [
{
order: Number,
include: 'String' or Referen
ce,
},
...
]</th>
    </tr>
    </thead>
    <tr>
        <td>portalsForPa
<br/>
geLoad</td>
<td>Array</td>
        <td colspan="2">A list of sys_ids of portals [sp_portal] that
<br/>
load the widget dependency. If empty,
<br/>
the dependency is included on the page
<br/>
load for all portals.</td>
    </tr>
<tr>
        <td></td>
<td></td>
        <td colspan="2">Metadata for the application metadata.
<br/>
With the installMethod property, you can
<br/>
map the application metadata to an
<br/>
output directory that loads only in specific
<br/>
circumstances.</td>
    </tr>
<tr>
        <td rowspan="2">$meta</td>
        <td rowspan="2">Object</td>
<td>$meta: {
<br/>
installMethod: 'String'
<br/>
}</td>
    </tr>
</table>

Valid values for installMethod:

* demo: Outputs the application metadata to the metadata/unload.demo directory to be installed with the application when the Load demo data option is selected.
* first install: Outputs the application metadata to the metadata/unload directory to be installed only the first



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>time an application is installed on an instance.</td>
</tr>
</tbody>
</table>

## Example

```javascript
import { SPWidgetDependency } from '@servicenow/sdk/core'

SPWidgetDependency({
  $id: 'samplejs',
  name: 'Sample',
  angularModuleName: 'samplejs',
  includeOnPageLoad: true,
  portalsForPageLoad: ['b4572a48262a16df3032b48cef75a853', 'fe12dbbed14bd3f712f0787141c2f656'],
  cssIncludes: [
    {
      order: 100,
      include: localCss,
    },
    {
      order: 200,
      include: '94112ccb0fb3c2ed072b01d3cb401196',
    },
  ],
  jsIncludes: [
    {
      order: 100,
      include: localJs,
    },
    {
      order: 200,
      include: 'f8af18a5e6c71a3702c4f2038b43cf62',
    },
  ],
})
```

### CssInclude object

Create a CSS include `[sp_css_include]` to reference a style sheet or external CSS in a widget dependency.



---



Zurich Build or modify applications

# Properties

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>$id</td>
<td>String or Number</td>
<td>
Required. A unique ID for the metadata object. When you build the application, this ID is hashed into a unique sys_id.<br><br>
Format: <code>Now.ID['String' or Number]</code>
</td>
</tr>
<tr>
<td>name</td>
<td>String</td>
<td>Required. The name of the CSS include.</td>
</tr>
<tr>
<td>url</td>
<td>String</td>
<td>
The URL to an external CSS file. This property is required if a style sheet isn't provided with the spCss property.
</td>
</tr>
<tr>
<td>spCss</td>
<td>String</td>
<td>
The sys_id of a style sheet [sp_css]. This property is required if an external CSS file isn't provided with the url property.
</td>
</tr>
<tr>
<td>rtlCssUrl</td>
<td>String</td>
<td>
The URL to an external right-to-left (RTL) CSS file for mirroring the direction of a widget when the session language is a right-to-left language, such as Hebrew. For more information, see <a href="https://docs.servicenow.com/bundle/now-platform/page/build/applications/task/styling-for-right-to-left-languages.html" target="_blank">Styling for right-to-left languages in portals</a>.
</td>
</tr>
<tr>
<td>lazyLoad</td>
<td>Boolean</td>
<td>
Flag that indicates how to load the CSS Include. This property applies only if you use the spCSS property to specify a style sheet.<br>
Valid values:<br><br>
* true: The CSS include loads asynchronously to improve page load time.<br><br>
* false: The CSS include doesn't load asynchronously.<br><br>
Default: false
</td>
</tr>
</tbody>
</table>



---


Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>$meta</td>
<td>Object</td>
<td>
Metadata for the application metadata.  
With the installMethod property, you can map the application metadata to an output directory that loads only in specific circumstances.  
<pre>
$meta: {
  installMethod: 'String'
}
</pre>
Valid values for installMethod:  
* demo: Outputs the application metadata to the metadata/unload.demo directory to be installed with the application when the **Load demo data** option is selected.  
* first install: Outputs the application metadata to the metadata/unload directory to be installed only the first time an application is installed on an instance.
</td>
</tr>
</tbody>
</table>

## Example

```javascript
import { CssInclude } from '@servicenow/sdk/core'

const localCss = CssInclude({
  $id: '22bcf16da81e2bc0340c53d50d531adf',
  name: 'Sample Styles',
  spCss: '50e3e32aa321b1c7d1945c5f423228bd',
})
```

## JsInclude object

Create a JS include `[sp_js_include]` to reference a UI script or external JavaScript code in a widget dependency.



---



servicenow  
Zurich Build or modify applications

# Properties

Name
Type
Description

<table>
    <thead>
    <tr>
        <th>$id</th>
        <th>String or
Number</th>
        <th colspan="2">Required. A unique ID for the metadata
<br/>
object. When you build the application,
<br/>
this ID is hashed into a unique sys_id.
<br/>
Format: Now.ID['String' or Number]</th>
    </tr>
    </thead>
    <tr>
        <td>name</td>
<td>String</td>
        <td colspan="2">Required. The name of the JS include.</td>
    </tr>
<tr>
        <td>url</td>
<td>String</td>
        <td colspan="2">The URL to an external JavaScript file.
<br/>
The URL should be an absolute path.
<br/>
This property is required if a UI script isn't
<br/>
provided with the sysUiScript property.</td>
    </tr>
<tr>
        <td>sysUiScript</td>
<td>String</td>
        <td colspan="2">The sys_id of a UI script [sys_ui_script].
<br/>
This property is required if an external
<br/>
JavaScript file isn't provided with the url
<br/>
property.</td>
    </tr>
<tr>
        <td></td>
<td></td>
        <td colspan="2">Metadata for the application metadata.
<br/>
With the installMethod property, you can
<br/>
map the application metadata to an
<br/>
output directory that loads only in specific
<br/>
circumstances.</td>
    </tr>
<tr>
        <td rowspan="2">$meta</td>
        <td rowspan="2">Object</td>
<td>$meta: {
<br/>
installMethod: 'String'
<br/>
}</td>
    </tr>
</table>

Valid values for installMethod:

* demo: Outputs the application metadata to the metadata/unload.demo directory to be installed with the application when the Load demo data option is selected.
* first install: Outputs the application metadata to the metadata/unload directory to be installed only the first

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



servicenow  
Zurich Build or modify applications

# Table API - ServiceNow Fluent

The Table API defines tables `[sys_db_object]` to store data in a scoped application.

Create a table using the Table object. From the schema property, add Column objects, such as StringColumn or IntegerColumn, to define the columns.

For general information about tables, see [Table administration])(https://www.servicenow.com/docs/csh?topicname=c_TableAdministration&version=zurich&pubname=zurich-platform-administration).

Related concepts

* ServiceNow Fluent

## Table object

Create a table `[sys_db_object]` in a scoped application.

### Properties

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>name</td>
<td>String</td>
<td>Required. A name for the table beginning with the application scope and in all lowercase letters in the following format:</td>
</tr>
</tbody>
</table>

## Example

```javascript
import { JsInclude } from '@servicenow/sdk/core'

const localJs = JsInclude({
  $id: '98239e4eadfac88b01cce7daa23b6fc3',
  name: 'Sample Framework',
  sysUiScript: 'b67af05645f738df1f286bb3e9ecd55f',
})
```

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>time an application is installed on an instance.</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
<code>&lt;scope&gt;_&lt;name&gt;</code>. The name should match the variable identifier of the Table object.  
<br><br>
<strong>Note:</strong> To add columns to an existing table in a different application scope, you can provide the name of the table without the application scope followed by <code>as any</code>. The column names must begin with the application scope instead.  
<br><br>
Maximum length: 80
</td>
</tr>
<tr>
<td>schema</td>
<td>Array</td>
<td>
Required. A list of Column objects. For more information, see <a href="#">Column object</a>.
</td>
</tr>
<tr>
<td>extends</td>
<td>String</td>
<td>
The name of any other table on which the table is based.  
<br><br>
Extending a base table incorporates all the fields of the original table and creates system fields for the new table. If they are in the same scope or if they can be configured from other scopes, you can extend tables that are marked as extensible.
</td>
</tr>
<tr>
<td>label</td>
<td>String or Array</td>
<td>
A unique label for the table in list and form views. Field labels can be provided as a string or an array of label objects. For more information, see <a href="#">label object</a>.  
<br><br>
Maximum length: 80  
<br><br>
Default: the value of the name property
</td>
</tr>
</tbody>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved. Terms of Use Privacy Statement  
ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



servicenow  
Zurich Build or modify applications

Name
Type
Description

<table>
    <thead>
    <tr>
        <th>licensingCon
<br/>
fig</th>
        <th>Object</th>
        <th>The licensing configuration
<br/>
[ua_table_licensing_config] for a table.
<br/>
For more information, see licensingConfig
<br/>
object.</th>
    </tr>
    </thead>
    <tr>
        <td>display</td>
<td>String</td>
<td>The default display column. Use a column
<br/>
name from the schema property.</td>
    </tr>
<tr>
        <td>extensible</td>
<td>Boolean</td>
<td>Flag that indicates whether other tables
<br/>
can extend the table.
<br/>
Valid values:
<br/>
• true: Other tables can extend the table.
<br/>
• false: Other tables can't extend the
<br/>
table.
<br/>
Changing this property from true to false
<br/>
prevents the creation of additional child
<br/>
tables but existing child tables remain
<br/>
unchanged.
<br/>
Default: false</td>
    </tr>
<tr>
        <td>liveFeed</td>
<td>Boolean</td>
<td>Flag that indicates if live feeds are
<br/>
available for records in the table.
<br/>
Valid values:
<br/>
• true: Live feeds are provided for records
<br/>
in the table. This option adds the Show
<br/>
Live Feed option ( ) in the form
<br/>
header.
<br/>
• false: Live feeds aren't provided for
<br/>
records in the table.
<br/>
Default: false</td>
    </tr>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>accessibleFrom</td>
<td>String</td>
<td>
The application scopes that can access the table.  
Valid values:  
* public: The table is accessible from all application scopes.  
* package_private: The table is accessible from only the application scope it's in.  

Default: public
</td>
</tr>
<tr>
<td>callerAccess</td>
<td>String</td>
<td>
The access level for cross-scope requests.  
Valid values:  
* restricted: Calls to the resource must be manually approved. Access requests are tracked in the Restricted Caller Access table with a status of Requested.  
* tracking: Calls to the resource are automatically approved. Calls are tracked in the Restricted Caller Access table with a status of Allowed.  
* none: Cross-scope calls to the resource are approved or denied based on the value of the accessibleFrom property.  

For more information, see Restricted caller access privilege settings.  

Default: none
</td>
</tr>
<tr>
<td>actions</td>
<td>Array</td>
<td>
A list of access options.  
Valid values:  
* read: Allow script objects from other application scopes to read records
</td>
</tr>
</tbody>
</table>



---



Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
stored in this table. For example, a script in another application can query data on this table. Read access is required to grant any other API record operations.

* create: Allow script objects from other application scopes to create records in this table. For example, a script in another application can insert a new record in this table.

* update: Allow script objects from other application scopes to modify records stored in this table. For example, a script in another application can modify a field value on this table.

* delete: Allow script objects from other application scopes to delete records from this table. For example, a script in another application can remove a record from this table.

Default: read
</td>
</tr>
<tr>
<td>allowWebServiceAccess</td>
<td>Boolean</td>
<td>
Flag that indicates whether web services can make calls to the table.  
Valid values:

* true: Web services can make calls to the table.

* false: Web services can't make calls to the table.

Default: false
</td>
</tr>
<tr>
<td>allowNewFields</td>
<td>Boolean</td>
<td>
Flag that indicates whether to allow design time configuration of new fields on the table from other application scopes.  
Valid values:
</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
* true: Allow design time configuration of new fields on the table from other application scopes.<br><br>
* false: Don't allow design time configuration of new fields on the table from other application scopes.<br><br>
Default: false
</td>
</tr>
<tr>
<td>allowUiActions</td>
<td>Boolean</td>
<td>
Flag that indicates whether to allow design time configuration of UI actions on the table from other application scopes.<br>
Valid values:<br><br>
* true: Allow design time configuration of UI actions on the table from other application scopes.<br><br>
* false: Don't allow design time configuration of UI actions on the table from other application scopes.<br><br>
Default: false
</td>
</tr>
<tr>
<td>allowClientScripts</td>
<td>Boolean</td>
<td>
Flag that indicates whether to allow design time configuration of client scripts on the table from other application scopes.<br>
Valid values:<br><br>
* true: Allow design time configuration of client scripts on the table from other application scopes.<br><br>
* false: Don't allow design time configuration of client scripts on the table from other application scopes.
</td>
</tr>
</tbody>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement  
ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>Default: false</td>
</tr>
<tr>
<td>audit</td>
<td>Boolean</td>
<td>
Flag that indicates whether to track the creation, update, and deletion of all records in the table.<br/>
Valid values:<br/>
* true: Track the creation, update, and deletion of all records in the table<br/>
* false: Don't track the creation, update, and deletion of all records in the table.<br/>
Default: false
</td>
</tr>
<tr>
<td>readOnly</td>
<td>Boolean</td>
<td>
Flag that indicates whether users can edit fields in the table.<br/>
Valid values:<br/>
* true: Users can't edit fields in the table.<br/>
* false: Users can edit fields in the table.<br/>
Default: false
</td>
</tr>
<tr>
<td>textIndex</td>
<td>Boolean</td>
<td>
Flag that indicates whether search engines index the text in a table.<br/>
Valid values:<br/>
* true: The table's text is indexed.<br/>
* false: The table's text isn't indexed.<br/>
Default: false
</td>
</tr>
<tr>
<td>attributes</td>
<td>Object</td>
<td>
Key and value pairs of any supported dictionary attributes [sys_schema_attribute]. For example:
</td>
</tr>
</tbody>
</table>



---



Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
<pre>attributes:
{
    updateSyncCustom: Boolean,
    nativeRecordLock: Boolean
}
</pre>
For more information, see <a href="#">Dictionary Attributes</a>.
</td>
</tr>
<tr>
<td>index</td>
<td>Array</td>
<td>
A list of column references to generate indexes in the metadata XML of the table. The value of the element property should match the object key used with the Column object.

A database index increases the speed of accessing data from the table with the expense of using additional storage.

<pre>index: [
 {
     name: 'String',
     element: 'String',
     unique: Boolean
 },
 ...
]</pre>
</td>
</tr>
<tr>
<td>autoNumber</td>
<td>Object</td>
<td>
The auto-numbering configuration [sys_number] for a table. For more information, see <a href="#">autoNumber object</a>.
</td>
</tr>
<tr>
<td>scriptableTable</td>
<td>Boolean</td>
<td>
Flag that indicates whether the table is a remote table that uses data retrieved from an external source. For more information, see <a href="#">Remote tables</a>.<br/>
Valid values:<br/>
* true: The table is a remote table.<br/>
* false: The table isn't a remote table.
</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>Default: false</td>
</tr>
</tbody>
</table>

## Example

For typeahead support for columns, assign the Table object to an exported variable with the same name as the name property.

```javascript
import { Table, StringColumn } from "@servicenow/sdk/core";
import { myFunction } from "../server/myFunction.js";

export const x_snc_example_to_do = Table({
  name: 'x_snc_example_to_do',
  label: 'My To Do Table',
  extends: 'task',
  schema: {
    status: StringColumn({ label: 'Status' }),
    deadline: StringColumn({
      label: 'Deadline',
      active: true,
      mandatory: false,
      readOnly: false,
      maxLength: 40,
      dropdown: 'none',
      attributes: {
        updateSync: false,
      },
      default: 'today',
      dynamicValueDefinitions: {
        type: 'calculated_value',
        calculatedValue: '',
      },
      choices: {
        choice1: {
          label: 'Choice1 Label',
          sequence: 0,
          inactiveOnUpdate: false,
          dependentValue: '5',
          hint: 'hint',
          inactive: false,
```



---



servicenow  
Zurich Build or modify applications

```javascript
language: 'en',
},
choice2: { label: 'Choice2 Label', sequence: 1 },
}),
dynamic1: StringColumn({
  dynamicValueDefinitions: {
    type: 'calculated_value',
    calculatedValue: myFunction,
  },
}),
dynamic2: StringColumn({
  dynamicValueDefinitions: {
    type: 'dynamic_default',
    dynamicDefault: `gs.info()`,
  },
}),
dynamic3: StringColumn({
  dynamicValueDefinitions: {
    type: 'dependent_field',
    columnName: 'status',
  },
}),
dynamic4: StringColumn({
  dynamicValueDefinitions: {
    type: 'choices_from_other_table',
    table: 'sc_cat_item',
    field: 'display',
  },
}),
},
actions: ['create', 'read'],
display: 'deadline',
accessibleFrom: 'package_private',
allowClientScripts: true,
allowNewFields: true,
allowUiActions: true,
allowWebServiceAccess: true,
extensible: true,
liveFeed: true,
callerAccess: 'none',
autoNumber: {
  number: 10,
```

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved. Terms of Use Privacy Statement  
ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---


servicenow  
Zurich Build or modify applications

```javascript
numberOfDigits: 2,
prefix: 'abc',
},
audit: true,
readOnly: true,
textIndex: true,
attributes: {
  updateSync: true,
},
index: [
  {
    name: 'idx',
    element: 'status',
    unique: true,
  },
],
})
```

## Column object

Add a column `[sys_dictionary]` to a table.

Add Column objects in the schema property of the Table object.

There are many types of columns based on the field type. Column objects use the format `<Type>Column` where `<Type>` is the field type.  
For information about field types, see [Field types reference])(https://www.servicenow.com/docs/csh?topicname=r_FieldTypes&version=zurich&pubname=zurich-platform-administration).

The following types of columns are supported:  
ListColumn, RadioColumn, StringColumn, ChoiceColumn, ScriptColumn, BooleanColumn, ConditionsColumn, DecimalColumn, IntegerColumn, VersionColumn, DomainIdColumn, FieldNameColumn, ReferenceColumn, TableNameColumn, UserRolesColumn, BasicImageColumn, DocumentIdColumn, DomainPathColumn, TranslatedTextColumn, SystemClassNameColumn, TranslatedFieldColumn, GenericColumn, DateColumn, DateTimeColumn, CalendarDateTime, BasicDateTimeColumn, DueDateColumn, CalendarDateTime, IntegerDateColumn, ScheduleDateTimeColumn, and OtherDateColumn.



---



Zurich Build or modify applications

# Properties

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>label</td>
<td>String or Array</td>
<td>
A unique label for the column that appears on list headers and form fields. Field labels can be provided as a string or an array of label objects. For more information, see <a href="#">label object</a>.<br><br>
Default: the key used for the column object
</td>
</tr>
<tr>
<td>maxLength</td>
<td>Number</td>
<td>
The maximum length of values in the column.<br><br>
A length of under 254 appears as a single-line text field. Anything 255 characters or over appears as a multi-line text box.<br><br>
<b>Note:</b> To avoid data loss, only decrease the length of a string field when you’re developing a new application and not when a field contains data.<br><br>
Default: varies depending on the column type
</td>
</tr>
<tr>
<td>active</td>
<td>Boolean</td>
<td>
Flag that indicates whether to display the field in lists and forms.<br>
Valid values:<br><br>
* true: Displays the field.<br>
* false: Hides the field.<br><br>
Default: true
</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

<table>
    <thead>
    <tr>
        <th>Name</th>
        <th>Type</th>
        <th>Description</th>
    </tr>
    </thead>
    <tr>
        <td>mandatory</td>
<td>Boolean</td>
<td>Flag that indicates whether the field must
<br/>
contain a value to save a record.
<br/>
Valid values:
<br/>
• true: The field must contain a value.
<br/>
• false: The field isn't required.
<br/>
Default: false</td>
    </tr>
<tr>
        <td>readOnly</td>
<td>Boolean</td>
<td>Flag that indicates whether you can edit
<br/>
the field value.
<br/>
Valid values:
<br/>
• true: You can't change the value, and
<br/>
the system calculates and displays the
<br/>
data for the field.
<br/>
• false: You can change the field value.
<br/>
Default: false</td>
    </tr>
<tr>
        <td>default</td>
<td>Any</td>
<td>The default value of the field when
<br/>
creating a record. The value must use the
<br/>
correct type based on the column type.</td>
    </tr>
<tr>
        <td>choices</td>
<td>Object</td>
<td>A list of choices [sys_choice] for a column.
<br/>
For more information, see choices object.
<br/>
This property only applies to
<br/>
ChoiceColumn objects and column types
<br/>
that extend choice columns. It can
<br/>
include either an array of primitive values
<br/>
or a series of choice objects.</td>
    </tr>
<tr>
        <td>attributes</td>
<td>Object</td>
<td>Key and value pairs of any
<br/>
supported dictionary attributes
<br/>
[sys_schema_attribute]. For example:</td>
    </tr>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



servicenow  
Zurich Build or modify applications

Name
Type
Description

<table>
    <thead>
    <tr>
        <th></th>
        <th></th>
        <th></th>
        <th>attributes:
<br/>
{
<br/>
updateSyncCustom: Boolean,
<br/>
nativeRecordLock: Boolean
<br/>
}</th>
    </tr>
    </thead>
    <tr>
        <td></td>
<td></td>
        <td colspan="2">For more information, see Dictionary
<br/>
Attributes.</td>
    </tr>
<tr>
        <td rowspan="3">functionDefi
<br/>
nition</td>
        <td rowspan="3">String</td>
        <td colspan="2">The definition of a function that the
<br/>
field performs, such as a mathematical
<br/>
operation, field length computation, or
<br/>
day of the week calculation.
<br/>
Each definition begins with
<br/>
glidefunction:, followed by the
<br/>
operation to be performed (such
<br/>
as, concat), followed by function
<br/>
parameters. Constants must be enclosed
<br/>
in single quotes.
<br/>
For example, the following function
<br/>
definition creates a field that shows the
<br/>
short description, followed by a space,
<br/>
followed by the caller name:</td>
    </tr>
<tr>
        <td></td>
<td>functionDefinition: 'glidefunctio
<br/>
n:concat(short_description, ' '
<br/>
, caller_id.name)'</td>
    </tr>
<tr>
        <td colspan="2">For more information about function
<br/>
definitions, see Function field.</td>
    </tr>
<tr>
        <td>dynamicVal
<br/>
ueDefinitions</td>
<td>Object</td>
        <td colspan="2">Default values that are generated
<br/>
dynamically based on dynamic filters.
<br/>
Provide a combination of a type and
<br/>
a related behavior key to specify
<br/>
dynamic defaults. The following types are
<br/>
supported:
<br/>
• dynamic_default: Provide a function
<br/>
from the Dynamic Filter Options</td>
    </tr>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the  
United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are  
associated.



---


Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
[sys_filter_option_dynamic] table. For more information, see <a href="#">Create a dynamic filter option</a>. For example:
<pre><code>dynamicValueDefinitions: {
  type: 'dynamic_default',
  dynamicDefault: `gs.info()`,
},
</code></pre>

* dependent_field: Provide another column name from the same table. For example:
<pre><code>dynamicValueDefinitions: {
  type: 'dependent_field',
  columnName: 'status',
},
</code></pre>

* calculated_value: Provide a function for calculating the value. The function can be imported from a JavaScript module or be defined inline. For example:
<pre><code>dynamicValueDefinitions: {
  type: 'calculated_value',
  calculatedValue: function,
},
</code></pre>

* choices_from_other_table: Provide choices from a column on another table. For example:
<pre><code>dynamicValueDefinitions: {
  type: 'choices_from_other_table',
  table: 'sc_cat_item',
  field: 'display',
},
</code></pre>
</td>
</tr>
<tr>
<td>dropdown</td>
<td>String</td>
<td>An option for how a list of choices displays for list and form views of the table. This property only applies to ChoiceColumn</td>
</tr>
</tbody>
</table>



---



Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
objects and column types that extend choice columns.  
Valid values:  
* none: The choices aren't enforced.  
* dropdown_without_none: A menu without the -- None -- option. If you select this option, you must configure the default property for the column.  
* dropdown_with_none: A menu with the -- None -- option. The default value is -- None --.  
* suggestion: Choices are displayed in a list of suggested values.  

Default: none
</td>
</tr>
</tbody>
</table>

## Example

Column names are provided as object keys paired with the column definitions.

```javascript
schema: {
  deadline: DateColumn({ label: 'Deadline' }),
  state: StringColumn({
    label: 'State',
    choices: {
      ready: { label: 'Ready' },
      completed: { label: 'Completed' },
      inProgress: { label: 'In Progress' },
    }
  }),
  task: StringColumn({ label: 'Task', maxLength: 120 }),
}
```

If the table name doesn't include the application scope, column names must be prefixed with the application scope instead.



---



Zurich Build or modify applications

``` 
schema: {
  x_scope_myColumn: StringColumn({...})
}
```

## choices object

Configure choices `[sys_choice]` for a column in a table.

The choices object is a property within the Column object. Use the choices object with supported column types in the schema property of a Table object. Only certain column types extend the choice column type (ChoiceColumn) and can include choices.

### Properties

Name
Type
Description

<table>
    <tr>
        <td>label</td>
<td>String</td>
<td>Required. The text to display for the
<br/>
choice in the list.</td>
    </tr>
<tr>
        <td>dependentV
<br/>
alue</td>
<td>String</td>
<td>A value that you map
<br/>
to the dependentField in the
<br/>
dynamicValueDefinitions property of the
<br/>
Column object.</td>
    </tr>
<tr>
        <td>hint</td>
<td>String</td>
<td>A short description of the choice that
<br/>
displays as tooltip when hovering over it.</td>
    </tr>
<tr>
        <td>language</td>
<td>String</td>
<td>The BCP 47 code of the language for the
<br/>
translated choice.
<br/>
Default: en</td>
    </tr>
<tr>
        <td>sequence</td>
<td>Integer</td>
<td>The order in the list of choices that a
choice occurs.</td>
    </tr>
<tr>
        <td>inactive</td>
<td>Boolean</td>
<td>Flag that indicates whether to show the
<br/>
choice in the list.
<br/>
Valid values:
<br/>
• true: The choice is hidden from the list.</td>
    </tr>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement  
ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
* false: The choice appears in the list.<br><br>
Default: false
</td>
</tr>
</tbody>
</table>

## Example

The `choices` object includes a series of choice objects, where the names of the choices are provided as object keys paired with the choices definitions.

```javascript
choices: {
  choice1: {
    label: 'Choice1 Label',
    sequence: 0,
    inactiveOnUpdate: false,
    dependentValue: '5',
    hint: 'hint',
    inactive: false,
    language: 'en',
  },
  choice2: { label: 'Choice2 Label', sequence: 1 },
}
```

## label object

Configure a field label `[sys_documentation]` for a table or column.

The label object is a property within the Table and Column objects.

### Properties

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>language</td>
<td>String</td>
<td>The <a href="https://tools.ietf.org/html/bcp47" target="_blank">BCP 47</a> code of the language for the field label. A language can have only one label, so each language must be unique within an array of label objects.</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

<table>
    <thead>
    <tr>
        <th>Name</th>
        <th>Type</th>
        <th>Description</th>
    </tr>
    </thead>
    <tr>
        <td>label</td>
<td>String</td>
<td>The text of the field label in the specified
<br/>
language.</td>
    </tr>
<tr>
        <td>hint</td>
<td>String</td>
<td>A short description that displays as a
<br/>
tooltip when hovering over the field label.</td>
    </tr>
<tr>
        <td>help</td>
<td>String</td>
<td>Additional information about the field.
<br/>
Help text isn’t displayed in form or list views
<br/>
of the table.</td>
    </tr>
<tr>
        <td>plural</td>
<td>String</td>
<td>The plural form of the field label.</td>
    </tr>
<tr>
        <td>url</td>
<td>String</td>
<td>A URL for a web page that provides
<br/>
information about the field. When a URL is
<br/>
provided, the label displays as a hyperlink.</td>
    </tr>
<tr>
        <td>urlTarget</td>
<td>String</td>
<td>Not used (deprecated).</td>
    </tr>
</table>

**Example**

```plaintext
label: [
  {
    label: 'English description',
    language: 'en',
    hint: 'Provide a short description'
  },
  {
    label: 'Description de español',
    language: 'es'
  },
]
```

**licensingConfig object**

Create a licensing configuration `[ua_table_licensing_config]` to track subscription counts for a table.

The licensingConfig object is a property within the Table object. If this property isn’t specified, a default licensing configuration with licenseModel set to none is generated for the table on the instance.



---



Zurich Build or modify applications

**Note:** Specifying a licensing model is not applicable for ServiceNow customers who build custom applications for their own use. Licensing models are used only by partners who sell and monitor the usage of resellable applications on the ServiceNow Store.

### Properties

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>licenseModel</td>
<td>String</td>
<td>
The model for tracking subscription usage.  
Valid values:  
* none: Licensing isn’t used for the table.  
* fulfiller: Fulfiller/requester operations are tracked. This model applies to applications in which users open requests and fulfillers address them. Fulfillment is determined by insert, update, and delete operations on records in one or more key tables in the application under a set of specified conditions. For more information, see Fulfillment tables.  
* producer: Producer operations are tracked. This model applies to applications in which users can perform insert, update, and delete operations on a table without identifying requesters and fulfillers.  

Default: none
</td>
</tr>
<tr>
<td>licenseRoles</td>
<td>Array</td>
<td>A list of roles for which any operations on records in the table count toward the subscription.</td>
</tr>
<tr>
<td>opDelete</td>
<td>Boolean</td>
<td>Flag that indicates whether a subscription is required to delete records for tables with the producer model.  
Valid values:</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
* true: A subscription is required to delete records in the table.<br>
* false: A subscription isn't required to delete records in the table.<br><br>
Default: true
</td>
</tr>
<tr>
<td>opInsert</td>
<td>Boolean</td>
<td>
Flag that indicates whether a subscription is required to insert records for tables with the producer model.<br>
Valid values:<br><br>
* true: A subscription is required to insert records in the table.<br>
* false: A subscription isn't required to insert records in the table.<br><br>
Default: true
</td>
</tr>
<tr>
<td>opUpdate</td>
<td>Boolean</td>
<td>
Flag that indicates whether a subscription is required to update records for tables with the producer model.<br><br>
* true: A subscription is required to update records in the table.<br>
* false: A subscription isn't required to update records in the table.<br><br>
Default: true
</td>
</tr>
<tr>
<td>licenseCondition</td>
<td>String</td>
<td>
A filter query that determines conditions for counting operations toward a subscription.
</td>
</tr>
</tbody>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement  
ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
For the fulfiller model, specify the set of conditions that determine whether the logged-in user is the fulfiller of the record.<br><br>
For the producer model, specify the set of conditions that determine whether records count toward the subscription.
</td>
</tr>
<tr>
<td>ownerCondition</td>
<td>String</td>
<td>A filter query that determines whether a user owns a record for the fulfiller model.</td>
</tr>
<tr>
<td>isFulfillment</td>
<td>Boolean</td>
<td>
Not used (deprecated). Flag that indicates whether to disallow updates by users who aren't subscribed to the application.<br>
Valid values:<br><br>
• true: Users who aren't subscribed to the application can't make updates to the table.<br><br>
• false: Users who aren't subscribed to the application can make updates to the table.<br><br>
Default: false
</td>
</tr>
</tbody>
</table>

**Example**

```javascript
licensingConfig: {
  licenseModel: 'fulfiller',
  opInsert: false,
  licenseRoles: ['admin'],
}
```

### autoNumber object

Configure auto-numbering `[sys_number]` for a table.

The autoNumber object is a property within the Table object.



---



Zurich Build or modify applications

# Properties

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>prefix</td>
<td>String</td>
<td>
A prefix for every record number in the table. For example, INC for Incident.<br><br>
Default: pre
</td>
</tr>
<tr>
<td>number</td>
<td>Integer</td>
<td>
The base record number for this table. Record numbers are automatically incremented, and the next number is maintained in the Counter [sys_number_counter] table.<br><br>
If you set the base number to a value higher than the current counter, the next record number uses the new base number. Otherwise the next record number uses the current counter. The counter doesn’t reset to a base number lower than itself.<br><br>
Default: 1000
</td>
</tr>
<tr>
<td>numberOfDigits</td>
<td>Integer</td>
<td>
The minimum number of digits to use after the prefix.<br><br>
Leading zeros are added to auto-numbers, if necessary. For example, INC0001001 contains three leading zeros. The number of digits can exceed the minimum length. For example, if numberOfDigits is 2 and more than 99 records are created on the table, the numbers continue past 100 (such as INC101).
</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
<strong>Warning:</strong> Changing this field can update all number values for existing records on a table. Take care when changing this field on a production instance.<br/><br/>
Default: 7
</td>
</tr>
</tbody>
</table>

## Example

```javascript
autoNumber: {
  prefix: 'TODO',
  number: 2000,
  numberOfDigits: 9,
}
```

To use the number in a table, you need to create a number column that uses the number as the default value. For example:

```javascript
number: IntegerColumn({
  default: 'javascript:getNextObjNumberPadded();'
})
```

# UI Action API - ServiceNow Fluent

The UI Action API defines custom user interface (UI) actions `[sys_ui_action]`, such as buttons, links, and context menu items on forms and lists.

For general information about UI actions, see [Create a UI action])(https://www.servicenow.com/docs/csh?topicname=t_EditingAUIAction&version=zurich&pubname=zurich-platform-administration).

Related concepts

* ServiceNow Fluent

### UiAction object

Create a UI action `[sys_ui_action]` to display on a form.

</page_header>

~~PDF generated on December 10, 2025~~  
~~©2025 ServiceNow. All rights reserved.~~  
~~Terms of Use Privacy Statement~~  
~~ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.~~



---



Zurich Build or modify applications

# Properties

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>$id</td>
<td>String or Number</td>
<td>
Required. A unique ID for the metadata object. When you build the application, this ID is hashed into a unique sys_id.<br><br>
Format: <code>Now.ID['String' or Number]</code>
</td>
</tr>
<tr>
<td>table</td>
<td>String</td>
<td>
Required. The name of the table on which the UI action is available.<br><br>
By default, the UI action also appears on tables that extend the selected table. For example, Task actions appear on the Incident table. Set the value to <code>global</code> to make the action available on all tables.
</td>
</tr>
<tr>
<td>name</td>
<td>String</td>
<td>
Required. The text that appears on the button, link, or context menu item. The name must be unique within the table specified.
</td>
</tr>
<tr>
<td>actionName</td>
<td>String</td>
<td>
A unique name to use when referencing the UI action in scripts.
</td>
</tr>
<tr>
<td>active</td>
<td>Boolean</td>
<td>
Flag that indicates whether the UI action is enabled.<br>
Valid values:<br><br>
* true: The UI action appears and executes.<br>
* false: The UI action is hidden.<br><br>
Default: true
</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

Name
Type
Description

<table>
    <tr>
        <td>form</td>
<td>Object</td>
<td>Options for how UI actions appear on
<br/>
forms. For more information, see form
<br/>
object.</td>
    </tr>
<tr>
        <td>list</td>
<td>Object</td>
<td>Options for how UI actions appear on
<br/>
the list view. For more information, see list
<br/>
object.</td>
    </tr>
<tr>
        <td>client</td>
<td>Object</td>
<td>Options to execute the script in the
<br/>
browser. For more information, see client
<br/>
object.</td>
    </tr>
<tr>
        <td>workspace</td>
<td>Object</td>
<td>Options for how UI actions function
<br/>
and appear in workspaces. For more
<br/>
information, see workspace object.</td>
    </tr>
<tr>
        <td>overrides</td>
<td>String or
<br/>
Reference</td>
<td>The name or variable identifier of another
<br/>
UI action that the UI action overrides.</td>
    </tr>
<tr>
        <td>showInsert</td>
<td>Boolean</td>
<td>Flag that indicates whether to show a
<br/>
button on new records before they're
<br/>
inserted.
<br/>
Valid values:
<br/>
• true: The button appears on records
<br/>
before they're inserted.
<br/>
• false: The button doesn't appear on
<br/>
records that haven't been inserted.
<br/>
Default: false</td>
    </tr>
<tr>
        <td>showUpdate</td>
<td>Boolean</td>
<td>Flag that indicates whether to show a
<br/>
button on existing records.
<br/>
Valid values:
<br/>
• true: The button appears on existing
<br/>
records.</td>
    </tr>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the  
United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are  
associated.



---



servicenow  
Zurich Build or modify applications

Name
Type
Description

<table>
    <thead>
    <tr>
        <th></th>
        <th></th>
        <th>• false: The button doesn't appear on
<br/>
existing records.
<br/>
Default: true</th>
    </tr>
    </thead>
    <tr>
        <td>showQuery</td>
<td>Boolean</td>
<td>Flag that indicates whether the UI action
<br/>
is visible on a list when a filter query is
<br/>
applied.
<br/>
Valid values:
<br/>
• true: The UI action appears when a filter
<br/>
query is applied.
<br/>
• false: The UI action doesn't appear a
<br/>
filter query is applied.
<br/>
Default: false</td>
    </tr>
<tr>
        <td>showMultiple
<br/>
Update</td>
<td>Boolean</td>
<td>Flag that indicates whether to show
<br/>
a button when multiple records are
<br/>
selected.
<br/>
Valid values:
<br/>
• true: The button appears when multiple
<br/>
records are selected.
<br/>
• false: The button doesn't appear when
<br/>
multiple records are selected.
<br/>
Default: false</td>
    </tr>
<tr>
        <td>condition</td>
<td>String</td>
<td>A JavaScript conditional statement that
<br/>
specifies the fields and values that must
<br/>
be true for the script to run.</td>
    </tr>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---


Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
<strong>Note:</strong>

* Don't use this property if you include the condition statement with the script property.

* The current object isn't available for conditions on a list context menu. If the list's showContextMenu property is true, any use of <code>current</code> on these actions is ignored.

* You can reference the parent record for the UI action conditions on a related list button. For example, to disable the <strong>New</strong> and <strong>Edit</strong> buttons on the Affected CIs related list for closed changes, copy the global m2m UI actions to the task_ci table and add a condition of parent.active.

* If you leave one of the fields that you specify in your condition statement empty, that condition defaults to true.

Format:

* To use text content from another file, refer to a file in the application using the following format:  
<code>Now.include('path/to/file')</code>.

* To provide an inline script, use string literals or template literals for multiple lines of code: `'Script'` or `` `Script` ``.
</td>
</tr>
<tr>
<td>script</td>
<td>Script</td>
<td>A client-side or server-side script that runs when the UI action is executed. Function</td>
</tr>
</tbody>
</table>



---


Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
names must be unique. This property supports inline JavaScript or a reference to another file in the application that contains a script.  
Format:  
<ul>
<li>To use text content from another file, refer to a file in the application using the following format: <code>Now.include('path/to/file')</code>.</li>
<li>To provide an inline script, use string literals or template literals for multiple lines of code: <code>'Script'</code> or <code>`Script`</code>.</li>
</ul>
</td>
</tr>
<tr>
<td>comments</td>
<td>String</td>
<td>Internal notes about the UI action.</td>
</tr>
<tr>
<td>messages</td>
<td>String</td>
<td>
Text strings that the UI action can use as a key to look up a localized message alternative from the Message [sys_ui_message] table. Each message key is on a separate line in the Messages field.  
<br><br>
The instance looks for a localized message string anytime the UI action makes a <code>getmessage('[message]')</code> call where the message string matches a key in the Messages field. For more information, see <a href="https://docs.servicenow.com/bundle/zurich-application-development/page/script/client-scripting/concept/c_TranslateClientScriptMessages.html" target="_blank" rel="noopener noreferrer">Translate a client script message</a>.
</td>
</tr>
<tr>
<td>hint</td>
<td>String</td>
<td>A short description of the UI action that displays as tooltip when hovering over it.</td>
</tr>
<tr>
<td>order</td>
<td>Number</td>
<td>The order in which the UI action appears. The order applies to buttons from left to right and to menu actions from top to bottom.</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

Name
Type
Description

<table>
    <thead>
    <tr>
        <th></th>
        <th></th>
        <th colspan="2">Default: 100</th>
    </tr>
    </thead>
    <tr>
        <td>isolateScript</td>
<td>Boolean</td>
        <td colspan="2">Flag that indicates whether the script runs
<br/>
in strict mode, with access to direct DOM,
<br/>
jQuery, prototype, and the window object
<br/>
turned off.
<br/>
Valid values:
<br/>
• true: Isolate the script and don't run it in
<br/>
strict mode.
<br/>
• false: Run the script in strict mode.
<br/>
Default: false</td>
    </tr>
<tr>
        <td>roles</td>
<td>Array</td>
        <td colspan="2">A list of variable identifiers of Role objects
<br/>
or names of roles required for the UI action
<br/>
to apply. For more information, see Role
<br/>
API - ServiceNow Fluent.</td>
    </tr>
<tr>
        <td>includeInVie
<br/>
ws</td>
<td>Array</td>
        <td colspan="2">A list of names of views in which the UI
action is included.</td>
    </tr>
<tr>
        <td>excludeFrom
<br/>
Views</td>
<td>Array</td>
        <td colspan="2">A list of names of views from which the UI
action is excluded.</td>
    </tr>
<tr>
        <td rowspan="2">$meta</td>
        <td rowspan="2">Object</td>
        <td rowspan="2"></td>
<td>Metadata for the application metadata.
<br/>
With the installMethod property, you can
<br/>
map the application metadata to an
<br/>
output directory that loads only in specific
<br/>
circumstances.</td>
    </tr>
<tr>
        <td>$meta: {
<br/>
installMethod: 'String'
<br/>
}</td>
    </tr>
<tr>
        <td></td>
<td></td>
        <td colspan="2">Valid values for installMethod:
<br/>
• demo: Outputs the application
<br/>
metadata to the metadata/
<br/>
unload.demo directory to be installed</td>
    </tr>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
with the application when the **Load demo data** option is selected.<br><br>
* first install: Outputs the application metadata to the metadata/unload directory to be installed only the first time an application is installed on an instance.
</td>
</tr>
</tbody>
</table>

**Example**

```javascript
import { UiAction } from '@servicenow/sdk/core'

UiAction({
  $id: Now.ID['car_info'],
  table: 'x_snc_ts_custom_cars',
  actionName: 'Car Information',
  name: 'View car info',
  active: true,
  showInsert: true,
  showUpdate: true,
  hint: 'View car info',
  condition: "current.type == 'SUV'",
  form: {
    showButton: true,
    showLink: true,
    showContextMenu: false,
    style: 'destructive',
  },
  list: {
    showLink: true,
    style: 'primary',
    showButton: true,
    showContextMenu: false,
    showListChoice: false,
    showBannerButton: true,
    showSaveWithFormButton: true,
  },
  workspace: {
    isConfigurableWorkspace: true,
```



---



Zurich Build or modify applications

```javascript
showFormButtonV2: true,
showFormMenuButtonV2: true,
clientScriptV2: `function onClick(g_form) {
}`,
},
script: `current.name = "updated by script";
         current.update();`,
roles: ['u_requestor'],
client: {
    isClient: true,
    isUi11Compatible: true,
    isUi16Compatible: true,
},
order: 100,
showQuery: false,
showMultipleUpdate: false,
isolateScript: false,
includeInViews: ['specialView'],
excludeFromViews: [],
})
```

## form object

Configure how a UI action appears on a form.

The form object is a property within the UiAction object.

### Properties

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>showButton</td>
<td>Boolean</td>
<td>
Flag that indicates whether to include a button on a form.  
Valid values:  
* true: A button appears on forms.  
* false: A button doesn't appear on forms.  
<br>
Default: false
</td>
</tr>
<tr>
<td>showLink</td>
<td>Boolean</td>
<td>
Flag that indicates whether to include a link in the Related Links section of a form.
</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

<table>
    <thead>
    <tr>
        <th>Name</th>
        <th>Type</th>
        <th>Description</th>
    </tr>
    </thead>
    <tr>
        <td></td>
<td></td>
<td>Valid values:
<br/>
• true: A link appears in the Related Links
<br/>
section.
<br/>
• false: A link doesn't appear in the
<br/>
Related Links section.
<br/>
Default: false</td>
    </tr>
<tr>
        <td>showContext
<br/>
Menu</td>
<td>Boolean</td>
<td>Flag that indicates whether to include an
<br/>
item in the context menu of a form.
<br/>
Valid values:
<br/>
• true: An item appears in the context
<br/>
menu.
<br/>
• false: An item doesn't appear in the
<br/>
context menu.
<br/>
Default: false</td>
    </tr>
<tr>
        <td>style</td>
<td>String</td>
<td>A style that defines how UI action buttons
<br/>
appear on a form.
<br/>
Valid values:
<br/>
• primary: Colors the UI action blue.
<br/>
• destructive: Colors the UI action red.
<br/>
• unstyled: The UI action isn’t styled.</td>
    </tr>
<tr>
        <td>$meta</td>
<td>Object</td>
<td>Metadata for the application metadata.
<br/>
With the installMethod property, you can
<br/>
map the application metadata to an
<br/>
output directory that loads only in specific
<br/>
circumstances.</td>
    </tr>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement

ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



servicenow  
Zurich Build or modify applications

# Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
<pre>
$meta: {
  installMethod: 'String'
}
</pre>
Valid values for installMethod:

* demo: Outputs the application metadata to the metadata/unload.demo directory to be installed with the application when the **Load demo data** option is selected.

* first install: Outputs the application metadata to the metadata/unload directory to be installed only the first time an application is installed on an instance.
</td>
</tr>
</tbody>
</table>

## Example

```javascript
form: {
  showButton: true,
  showLink: true,
  showContextMenu: false,
  style: 'destructive',
}
```

## list object

Configure how a UI action appears on the list view.

The list object is a property within the UiAction object.

### Properties

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>showButton</td>
<td>Boolean</td>
<td>Flag that indicates whether to include a button at the bottom of a list.</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
<b>Note:</b> Buttons at the bottom of a list appear regardless of condition and are evaluated per record on execution.  
Valid values:  
* true: A button appears at the bottom of lists.  
* false: A button doesn't appear at the bottom of lists.  
Default: false
</td>
</tr>
<tr>
<td>showLink</td>
<td>Boolean</td>
<td>
Flag that indicates whether to include a link in the Related Links section of a list.  
Valid values:  
* true: A link appears in the Related Links section.  
* false: A link doesn't appear in the Related Links section.  
Default: false
</td>
</tr>
<tr>
<td>showContext Menu</td>
<td>Boolean</td>
<td>
Flag that indicates whether to include an item in the context menu of a list.  
Valid values:  
* true: An item appears in the context menu.  
* false: An item doesn't appear in the context menu.  
Default: false
</td>
</tr>
</tbody>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement  
ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>style</td>
<td>String</td>
<td>
A style that defines how UI action buttons appear on the list view.  
Valid values:  
* primary: Colors the UI action blue.  
* destructive: Colors the UI action red.  
* unstyled: The UI action isn’t styled.
</td>
</tr>
<tr>
<td>showListChoice</td>
<td>Boolean</td>
<td>
Flag that indicates whether to include a choice in the Actions list of a list.  
> **Note:** Choices in the Actions list appear regardless of condition and are evaluated per record on execution.  
Valid values:  
* true: A choice appears in the Actions list.  
* false: A choice doesn't appear in the Actions list.  
Default: false
</td>
</tr>
<tr>
<td>showBannerButton</td>
<td>Boolean</td>
<td>
Flag that indicates whether to include a button on the banner of a list.  
> **Note:** Buttons on the banner of a list aren’t intended to support record-specific conditions. Only the first row is considered when the condition is evaluated to determine whether the button appears for the list. Don't use record-specific conditions, such as `current.getValue('state') === 'closed'`.  
Valid values:
</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
* true: A button appears on the banner of lists.  
* false: A button doesn't appear on the banner of lists.  

Default: false
</td>
</tr>
<tr>
<td>showSaveWithFormButton</td>
<td>Boolean</td>
<td>
Flag that indicates whether the form is saved when accessed from a list before executing the UI action button.  
Valid values:  
* true: The form must be saved before the UI action executes.  
* false: The form doesn't have to be saved before the UI action executes.  

Default: false
</td>
</tr>
<tr>
<td>$meta</td>
<td>Object</td>
<td>
Metadata for the application metadata. With the installMethod property, you can map the application metadata to an output directory that loads only in specific circumstances.  

```  
$meta: {  
    installMethod: 'String'  
}  
```  

Valid values for installMethod:  
* demo: Outputs the application metadata to the metadata/unload.demo directory to be installed with the application when the **Load demo data** option is selected.  
* first install: Outputs the application metadata to the metadata/unload directory to be installed only the first
</td>
</tr>
</tbody>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved. Terms of Use Privacy Statement  
ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



servicenow  
Zurich Build or modify applications

# Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>time an application is installed on an instance.</td>
</tr>
</tbody>
</table>

## Example

```javascript
list: {
  showButton: true,
  showLink: true,
  showContextMenu: false,
  style: 'primary',
  showListChoice: false,
  showBannerButton: true,
  showSaveWithFormButton: true,
}
```

## client object

Configure options to execute the UI action script in the browser.

The client object is a property within the UiAction object.

### Properties

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>isClient</td>
<td>Boolean</td>
<td>
Flag that indicates where the UI action script runs.  
Valid values:  
* true: The script runs on the client (the user's browser).  
* false: The script runs on the server.  
Default: false
</td>
</tr>
<tr>
<td>isUi11Compatible</td>
<td>Boolean</td>
<td>
Flag that indicates whether the UI action is supported in the legacy UI 11.  
Valid values:
</td>
</tr>
</tbody>
</table>



---



Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
* true: The UI action is supported in the legacy UI 11.<br>
* false: The UI action isn't supported in the legacy UI 11.<br>
<br>
Default: false
</td>
</tr>
<tr>
<td>isUi16Compatible</td>
<td>Boolean</td>
<td>
Flag that indicates whether the UI action is supported in the Core UI.<br>
Valid values:<br>
* true: The UI action is supported in the Core UI.<br>
* false: The UI action isn't supported in the Core UI.<br>
<br>
Default: false
</td>
</tr>
<tr>
<td>onClick</td>
<td>String</td>
<td>
The name of the JavaScript function to run when the UI action is executed. The function is defined with the script property.
</td>
</tr>
<tr>
<td>$meta</td>
<td>Object</td>
<td>
Metadata for the application metadata.<br>
With the installMethod property, you can map the application metadata to an output directory that loads only in specific circumstances.<br>
<pre><code>$meta: {
  installMethod: 'String'
}
</code></pre>
Valid values for installMethod:<br>
* demo: Outputs the application metadata to the metadata/unload.demo directory to be installed with the application when the **Load demo data** option is selected.
</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

# Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
* first install: Outputs the application metadata to the metadata/unload directory to be installed only the first time an application is installed on an instance.
</td>
</tr>
</tbody>
</table>

## Example

```javascript
client: {
  isClient: true,
  isUi11Compatible: true,
  isUi16Compatible: true,
  onClick: 'reopenIncident()'
}
```

## workspace object

Configure how a UI action functions and appears in workspaces.

The workspace object is a property within the UiAction object.

### Properties

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>isConfigurableWorkspace</td>
<td>Boolean</td>
<td>
Flag that indicates the type of workspace in which a UI action applies.  
Valid values:  
* true: The UI action applies to Configurable Workspaces.  
* false: The UI action applies to Legacy Workspaces.  

Default: false
</td>
</tr>
<tr>
<td>showFormButtonV2</td>
<td>Boolean</td>
<td>Flag that indicates whether to include a button on forms in a workspace.</td>
</tr>
</tbody>
</table>



---



Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
Valid values:<br><br>
* true: A button appears on forms.<br>
* false: A button doesn't appear on forms.<br><br>
Default: false
</td>
</tr>
<tr>
<td>showFormMenuButtonV2</td>
<td>Boolean</td>
<td>
Flag that indicates whether to include an item in the More Actions menu in a workspace.<br>
Valid values:<br><br>
* true: An item appears in the More Actions menu.<br>
* false: An item doesn't appear in the More Actions menu.<br><br>
Default: false
</td>
</tr>
<tr>
<td>clientScriptV2</td>
<td>String</td>
<td>
A script that runs when the UI action is executed in workspaces. This property supports inline JavaScript or a reference to another file in the application that contains a script.<br>
Format:<br><br>
* To use text content from another file, refer to a file in the application using the following format:<br>
`Now.include('path/to/file')`.<br><br>
* To provide an inline script, use string literals or template literals for multiple lines of code: `'Script'` or `` `Script` ``.
</td>
</tr>
<tr>
<td>$meta</td>
<td>Object</td>
<td>Metadata for the application metadata.</td>
</tr>
</tbody>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved.  Terms of Use Privacy Statement  
ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---


Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
With the installMethod property, you can map the application metadata to an output directory that loads only in specific circumstances.  
<br/>
<pre>
$meta: {
  installMethod: 'String'
}
</pre>
Valid values for installMethod:  
<br/>
* demo: Outputs the application metadata to the metadata/unload.demo directory to be installed with the application when the **Load demo data** option is selected.  
<br/>
* first install: Outputs the application metadata to the metadata/unload directory to be installed only the first time an application is installed on an instance.
</td>
</tr>
</tbody>
</table>

**Example**

```javascript
workspace: {
  isConfigurableWorkspace: true,
  showFormButtonV2: true,
  showFormMenuButtonV2: true,
  clientScriptV2: `function onClick(g_form) {
  }`,
}
```

## UI Page API - ServiceNow Fluent

The UI Page API defines custom user interface (UI) pages `[sys_ui_page]` that display forms, dialogs, lists, and other UI components.

A UI page displays as a web page and can be added to a widget for use in dashboards. For general information about UI pages, see [UI pages])(https://www.servicenow.com/docs/csh?topicname=r_UIPages&version=zurich&pubname=zurich-api-reference).



---



Zurich Build or modify applications

You can develop a simple React application with the UI Page API. In the src/client directory, add static content files that define the HTML, client script, and styling of the page. From the UiPage object, refer to the page's HTML entry point (index.html). For more information, see [User interface development with React])(https://www.servicenow.com/docs/bundle/zurich-application-development/page/build/servicenow-sdk/concept/ui-development-react.html).

Related concepts

* ServiceNow Fluent

## UiPage object

Create a UI page `[sys_ui_page]` for a custom user interface.

### Properties

Name
Type
Description

<table>
    <thead>
    <tr>
        <th>$id</th>
        <th>String or
Number</th>
        <th>Required. A unique ID for the metadata
<br/>
object. When you build the application,
<br/>
this ID is hashed into a unique sys_id.
<br/>
Format: Now.ID['String' or Number]</th>
    </tr>
    </thead>
    <tr>
        <td>endpoint</td>
<td>String</td>
<td>Required. The endpoint to access the web
<br/>
page. The endpoint value can't contain
<br/>
spaces.
<br/>
Format: <scope>_<ui_page_name>.do</td>
    </tr>
<tr>
        <td>description</td>
<td>String</td>
<td>A description of the user interface and its
<br/>
purpose.</td>
    </tr>
<tr>
        <td>direct</td>
<td>Boolean</td>
<td>Flag that indicates whether to omit the
<br/>
standard HTML, CSS, and JavaScript for
<br/>
a UI page. For React UI pages, set this
<br/>
property to true.
<br/>
Valid values:</td>
    </tr>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved. Terms of Use Privacy Statement  
ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
* true: Omit the standard HTML, CSS, and JavaScript and provide custom CSS and JavaScript for the page.<br/>
* false: Include the standard HTML, CSS, and JavaScript.<br/>
<br/>
Default: false
</td>
</tr>
<tr>
<td>html</td>
<td>String</td>
<td>
The body HTML code that defines what is rendered when the page is shown. It can contain either static XHTML, dynamically generated content defined as Jelly, or call script includes and UI Macros. This property supports an alias to import an index.html file for React development, a reference to another file in the application that contains HTML, or inline JavaScript.<br/>
<br/>
> **Note:** With React development and imported HTML, the html property of the UiPage object supports only one-way synchronization. After defining the HTML of a UI page in source code, if the HTML is modified outside of the source code, those changes aren't synchronized and reflected in the source code.<br/>
<br/>
Format:<br/>
* An alias to import the index.html file from the previous build for UI development with React. The alias can be any value and must also be imported in the now.ts file that contains the UiPage object:<br/>
```<br/>
import <alias> from 'path/to/index.html'.<br/>
```<br/>
* To use text content from another file, refer to a file in the
</td>
</tr>
</tbody>
</table>



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
application using the following format:  
<code>Now.include('path/to/file')</code>.

* To provide inline HTML, use string literals or template literals for multiple lines of code: `'HTML'` or `` `HTML` ``.
</td>
</tr>
<tr>
<td>category</td>
<td>String</td>
<td>
The type of UI page.  
Valid values:

* general: The page is general purpose.

* homepages: The page is used as a home page.

* htmleditor: The page is used to insert HTML content.

* kb: The page is used with a Knowledge Base.

* cms: The page is used with the Content Management System (CMS).

* catalog: The page is used with Service Catalog.
</td>
</tr>
<tr>
<td>clientScript</td>
<td>Script</td>
<td>
A script that runs in the browser, such as functions called by buttons. This script handles any required client-side processing needed, like setting focus to a field or other interactive DHTML features after a page is loaded. This property supports inline JavaScript or a reference to another file in the application that contains a script.

Client scripts for the UI page are deployed to the browser within a <code>&lt;script&gt;</code> tag, so the content can similarly be defined within the HTML field. The clientScript property
</td>
</tr>
</tbody>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved. Terms of Use Privacy Statement  
ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
can be used instead to define these scripts concisely to maintain the Jelly and HTML manageability.

Format:

* To use text content from another file, refer to a file in the application using the following format:  
  `Now.include('path/to/file')`.

* To provide an inline script, use string literals or template literals for multiple lines of code: `'Script'` or `` `Script` ``.
</td>
</tr>
<tr>
<td>processingScript</td>
<td>Script</td>
<td>
A script that runs on the server when the page is submitted, which is useful if your page has a form defined with the `<g:ui_form/>` or `<g:form/>` tags. This property supports a function from a JavaScript module, a reference to another file in the application that contains a script, or inline JavaScript.  
Format:

* For functions, use the name of a function, function expression, or default function exported from a JavaScript module and import it into the `.now.ts` file. For information about JavaScript modules, see [JavaScript modules and third-party libraries])(https://www.servicenow.com/docs/bundle/zurich-application-development/page/build/servicenow-sdk/concept/javascript-modules-third-party-libraries.html).

* To use text content from another file, refer to a file in the application using the following format:  
  `Now.include('path/to/file')`.
</td>
</tr>
</tbody>
</table>

PDF generated on December 10, 2025  
©2025 ServiceNow. All rights reserved. Terms of Use Privacy Statement  
ServiceNow, the ServiceNow logo, Now, and other ServiceNow marks are trademarks and/or registered trademarks of ServiceNow, Inc., in the United States and/or other countries. Other company and product names may be trademarks of the respective companies with which they are associated.



---



servicenow  
Zurich Build or modify applications

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td></td>
<td></td>
<td>
* To provide an inline script, use string literals or template literals for multiple lines of code: `Script` or `Script`.
</td>
</tr>
<tr>
<td>$meta</td>
<td>Object</td>
<td>
Metadata for the application metadata. With the installMethod property, you can map the application metadata to an output directory that loads only in specific circumstances.  
<pre>
$meta: {
  installMethod: 'String'
}
</pre>
Valid values for installMethod:  
* demo: Outputs the application metadata to the metadata/unload.demo directory to be installed with the application when the **Load demo data** option is selected.  
* first install: Outputs the application metadata to the metadata/unload directory to be installed only the first time an application is installed on an instance.
</td>
</tr>
</tbody>
</table>

## Example

In this example of UI development with React, the HTML of the page is imported from the `index.html` file in the `src/client` directory.

```typescript
//incident-manager.now.ts
import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import incidentPage from '../../client/index.html'

UiPage({
  $id:    Now.ID['incident-manager-page'],
  endpoint: '<scope>_incident_manager.do',
```



---



servicenow  
Zurich Build or modify applications

```
description: 'Incident Response Manager UI Page',
category: 'general',
html: incidentPage,
direct: true,
})
```

In the index.html file, the `<script>` tag refers to the main.jsx file in the src/client directory, which contains the component code.

```html
//index.html
<html>
<head>
   <title>Incident Response Manager</title>

   <!-- Initialize globals and Include ServiceNow's required scripts -->
   <sdk:now-ux-globals></sdk:now-ux-globals>

   <!-- Include your React entry point -->
   <script src="./main.jsx" type="module"></script>
</head>
<body>
   <div id="root"></div>
</body>
</html>
```



