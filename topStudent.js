function findTopStudent(data) {
  if (!data || data.length === 0) return null;
  const top = data.reduce((best, current) =>
    current.score > best.score ? current : best
  );
  return top.name;
}

module.exports = findTopStudent;
