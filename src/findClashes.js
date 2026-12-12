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

/* Claude-generated output in response to Lab 3

const { hasClash } = require('./clash');

// Returns each clashing pair once, as [a, b] in input order.
function findClashes(sessions) {
  const pairs = [];
  for (let i = 0; i < sessions.length; i++) {
    for (let j = i + 1; j < sessions.length; j++) {
      if (hasClash(sessions[i], sessions[j])) {
        pairs.push([sessions[i], sessions[j]]);
      }
    }
  }
  return pairs;
}

module.exports = { findClashes };

*/