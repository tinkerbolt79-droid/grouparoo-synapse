exports.appQuery = async ({ connection, query }) => {
  const result = await connection.request().query(query);
  return result.recordset;
};
