exports.getRows = async ({
  scheduleOptions,
  limit,
  offset,
  connection,
}) => {
  if (!scheduleOptions?.query) {
    throw new Error("query required");
  }

  // Basic implementation for now, should use validateQuery
  let queryWithLimitAndOffset = scheduleOptions.query;
  
  // Synapse/MSSQL pagination
  if (typeof limit === 'number') {
    // We need an ORDER BY for OFFSET/FETCH. If the query doesn't have one, this might fail.
    if (!queryWithLimitAndOffset.toLowerCase().includes('order by')) {
        queryWithLimitAndOffset += ' ORDER BY (SELECT NULL)';
    }
    queryWithLimitAndOffset += ` OFFSET ${offset || 0} ROWS FETCH NEXT ${limit} ROWS ONLY`;
  }

  const result = await connection.request().query(queryWithLimitAndOffset);
  return result.recordset;
};
