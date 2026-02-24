exports.getRowCount = async ({ connection, tableName, match }) => {
  let query = `SELECT COUNT(*) as count FROM ${tableName}`;
  if (match && Object.keys(match).length > 0) {
      const conditions = [];
      for (const key in match) {
          conditions.push(`${key} = '${match[key]}'`);
      }
      query += ` WHERE ${conditions.join(' AND ')}`;
  }
  const result = await connection.request().query(query);
  return parseInt(result.recordset[0].count);
};
