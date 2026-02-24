const { buildConnection } = require("@grouparoo/app-templates/dist/source/table");
const { getTables } = require("./getTables");
const { getColumns } = require("./getColumns");
const { getRows } = require("./getRows");
const { getRowCount } = require("./getRowCount");

const getPropertyValue = ({ row, key }) => row[key];
const getPropertyValues = ({ row }) => row;

exports.getConnection = () => {
  return buildConnection({
    apps: ["synapse"],
    name: "synapse-import-table",
    displayName: "Synapse Table Import",
    description: "Import from Synapse",
    tableOptionDescription: "Table name",
    getTables,
    getColumns,
    getRows,
    getRowCount,
    getPropertyValue,
    getPropertyValues,
    getSampleRows: getRows 
  });
};
