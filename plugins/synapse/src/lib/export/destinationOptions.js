exports.destinationOptions = async ({
  connection,
  appOptions,
  destinationOptions,
}) => {
  async function getColumns(tableName) {
    const result = await connection.request()
      .input('database', appOptions.database)
      .input('table', tableName)
      .query(`SELECT column_name FROM INFORMATION_SCHEMA.COLUMNS WHERE table_catalog = @database AND table_name = @table`);

    return result.recordset.map((row) => row.column_name).sort();
  }

  const response = {
    table: { type: "typeahead", options: [] },
    groupsTable: { type: "typeahead", options: [] },
    primaryKey: { type: "pending", options: [] },
    groupForeignKey: { type: "pending", options: [] },
    groupColumnName: { type: "pending", options: [] },
  };

  const result = await connection.request()
    .input('database', appOptions.database)
    .query(`SELECT table_name FROM INFORMATION_SCHEMA.TABLES WHERE table_catalog = @database`);

  const tables = result.recordset.map((row) => row.table_name).sort();

  response.table.options = tables;
  response.groupsTable.options = tables;

  if (destinationOptions.table) {
    response.primaryKey.type = "typeahead";
    response.primaryKey.options = await getColumns(
      destinationOptions.table?.toString()
    );
  }

  if (destinationOptions.groupsTable) {
    response.groupForeignKey.type = "typeahead";
    response.groupColumnName.type = "typeahead";
    response.groupForeignKey.options = await getColumns(
      destinationOptions.groupsTable?.toString()
    );
    response.groupColumnName.options = await getColumns(
      destinationOptions.groupsTable?.toString()
    );
  }

  return response;
};
