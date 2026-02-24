exports.getRows = async ({ connection, tableName, highWaterMark, limit, offset, match }) => {
  let query = `SELECT * FROM ${tableName}`;
  let where = [];
  
  if (match && Object.keys(match).length > 0) {
      for (const key in match) {
          where.push(`${key} = '${match[key]}'`);
      }
  }
  
  let sortColumn = 'user_id'; 
  if (highWaterMark && Object.keys(highWaterMark).length > 0) {
      const keys = Object.keys(highWaterMark);
      sortColumn = keys[0];
      for (const key of keys) {
          where.push(`${key} > '${highWaterMark[key]}'`);
      }
  }
  
  if (where.length > 0) {
      query += ` WHERE ${where.join(' AND ')}`;
  }
  
  // Ensure we always have an ORDER BY for OFFSET/FETCH
  query += ` ORDER BY ${sortColumn} ASC`;
  
  if (typeof limit === 'number') {
      query += ` OFFSET ${offset || 0} ROWS FETCH NEXT ${limit} ROWS ONLY`;
  }
  
  const result = await connection.request().query(query);
  return result.recordset;
};
