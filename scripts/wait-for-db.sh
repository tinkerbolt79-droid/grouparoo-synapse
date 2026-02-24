#!/bin/sh
set -e

echo "Waiting for Postgres..."
until pg_isready -h $POSTGRES_HOST -p $POSTGRES_PORT -U $POSTGRES_USER -P $POSTGRES_PASSWORD > /dev/null 2>&1; do
  echo "Postgres is unavailable - sleeping"
  sleep 2
done

echo "Waiting for MSSQL..."
until /opt/mssql-tools/bin/sqlcmd -S "$MSSQL_HOST" -U "$MSSQL_USER" -P "$MSSQL_PASSWORD" -Q "SELECT 1" > /dev/null 2>&1; do
  echo "MSSQL is unavailable - sleeping"
  sleep 5
done

echo "All databases are ready"
