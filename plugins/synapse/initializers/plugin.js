const { Initializer } = require("actionhero");
const { plugin } = require("@grouparoo/core");
const packageJSON = require("../package.json");

const { test } = require("../src/lib/test");
const { connect } = require("../src/lib/connect");
const { disconnect } = require("../src/lib/disconnect");
const { appQuery } = require("../src/lib/appQuery");
const { getConnection: getTableConnection } = require("../src/lib/table-import/connection");
const { getConnection: getQueryConnection } = require("../src/lib/query-import/connection");

class SynapsePlugin extends Initializer {
  constructor() {
    super();
    this.name = packageJSON.name;
  }

  async initialize() {

    plugin.registerPlugin({
      name: packageJSON.name,
      icon: "/public/@grouparoo/synapse/synapse.jpeg",
      apps: [
        {
          name: "synapse",
          displayName: "Azure Synapse",
          options: [
            { key: "host", displayName: "Host", required: true },
            { key: "port", displayName: "Port", required: false, defaultValue: 1433 },
            { key: "database", displayName: "Database", required: true },
            { key: "user", displayName: "User", required: true },
            { key: "password", displayName: "Password", required: true, type: "password" },
            { key: "encrypt", displayName: "Encrypt", required: false, defaultValue: "false" },
            { key: "trustServerCertificate", displayName: "Trust Server Certificate", required: false, defaultValue: "false" }
          ],
          methods: {
            test,
            connect,
            disconnect,
            appQuery
          },
        },
      ],
      connections: [
        getTableConnection(),
        getQueryConnection(),
      ],
    });
    
  }
}

exports.SynapsePlugin = SynapsePlugin;
