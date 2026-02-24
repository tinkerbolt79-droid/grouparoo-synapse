exports.destinationMappingOptions = async ({
  connection,
  appOptions,
  destinationOptions,
}) => {
  // MSSQL syntax
  const result = await connection.request()
    .input('database', appOptions.database)
    .input('table', destinationOptions.table)
    .query(`SELECT column_name FROM INFORMATION_SCHEMA.COLUMNS WHERE table_catalog = @database AND table_name = @table`);

  const columns = [];
  for (const row of result.recordset) {
    if (row.column_name !== destinationOptions.primaryKey) {
      columns.push({
        key: row.column_name,
        type: "any",
        important: true,
      });
    }
  }

  return {
    labels: {
      property: {
        singular: "Exported Property",
        plural: "Exported Properties",
      },
      group: {
        singular: "Exported Groups",
        plural: "Exported Groups",
      },
    },
    properties: {
      required: [
        { key: destinationOptions.primaryKey?.toString(), type: "any" },
      ],
      known: columns,
      allowOptionalFromProperties: false,
    },
  };
};
