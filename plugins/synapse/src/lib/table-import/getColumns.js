exports.getColumns = async ({ connection, tableName }) => {
  // tableName is like "dbo.users"
  let schema = 'dbo';
  let table = tableName;
  if (tableName.includes('.')) {
    [schema, table] = tableName.split('.');
  }
  
  const result = await connection.request()
    .input('schema', schema)
    .input('table', table)
    .query("SELECT column_name FROM information_schema.columns WHERE table_schema = @schema AND table_name = @table");
    
  return result.recordset.map(r => r.column_name);
};
