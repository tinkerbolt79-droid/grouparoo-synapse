exports.executeQuery = async ({
  connection,
  query,
}) => {
  const out = [];
  const result = await connection.request().query(query);
  result.recordset.forEach((row) => out.push(row));
  return out;
};
