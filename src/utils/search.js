export const searchRecords = (records, query) => {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return records;
  }

  return records.filter((record) =>
    Object.values(record).some((value) => {
      if (value === null || value === undefined) return false;
      return String(value).toLowerCase().includes(normalizedQuery);
    })
  );
};
