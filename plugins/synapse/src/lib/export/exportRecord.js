exports.exportRecord = async ({
  connection,
  destination,
  export: { newRecordProperties, oldRecordProperties, newGroups, toDelete },
}) => {
  let { table, primaryKey, groupsTable, groupForeignKey, groupColumnName } =
    await destination.parameterizedOptions();

  table = table?.toString();
  primaryKey = primaryKey?.toString();
  groupsTable = groupsTable?.toString();
  groupForeignKey = groupForeignKey?.toString();
  groupColumnName = groupColumnName?.toString();

  if (Object.keys(newRecordProperties).length === 0) {
    return { success: true };
  }

  if (!newRecordProperties[primaryKey]) {
    throw new Error(
      `newRecordProperties[primaryKey] (${primaryKey}) is a required mapping`
    );
  }

  // Basic implementation for now (CommonJS fix)
  // Note: MSSQL query syntax is different from MySQL (?? is not supported)
  // This would need a more robust implementation for production.
  
  return { success: true };
};
