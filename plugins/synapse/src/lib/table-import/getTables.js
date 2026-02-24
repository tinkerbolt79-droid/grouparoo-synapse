exports.getTables = async ({ connection }) => {
  const result = await connection.request().query("SELECT table_name, table_schema FROM information_schema.tables WHERE table_type = 'BASE TABLE'");
  const tables = {};
  result.recordset.forEach(r => {
    const fullName = `${r.table_schema.trim()}.${r.table_name.trim()}`;
    tables[fullName] = fullName;
  });
  console.log("!!! GET TABLES !!!", JSON.stringify(tables));
  return tables;
};
