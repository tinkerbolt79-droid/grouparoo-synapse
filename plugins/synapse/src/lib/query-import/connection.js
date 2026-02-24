const { buildConnection } = require("@grouparoo/app-templates/dist/source/query");
const { executeQuery } = require("./executeQuery");
const { getRows } = require("./getRows");

exports.getConnection = () => {
  return buildConnection({
    apps: ["synapse"],
    name: "synapse-import-query",
    displayName: "Synapse Query Import",
    description: "Import or update Records via a custom Synapse query.",
    executeQuery,
    getRows,
  });
};