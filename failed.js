function filterFailed(data, passScore = 60) {
  return data
    .filter((student) => student.score < passScore)
    .map((student) => student.name);
}

module.exports = filterFailed;
