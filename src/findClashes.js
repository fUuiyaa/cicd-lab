const { hasClash } = require('./clash');

function findClashes(sessions) {
  const clashes = [];

  for (let i = 0; i < sessions.length; i += 1) {
    for (let j = i + 1; j < sessions.length; j += 1) {
      if (hasClash(sessions[i], sessions[j])) {
        clashes.push([sessions[i], sessions[j]]);
      }
    }
  }

  return clashes;
}

module.exports = { findClashes };
