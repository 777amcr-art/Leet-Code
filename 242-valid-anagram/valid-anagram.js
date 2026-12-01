/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isAnagram = function(s, t)  {
  const first = Array.from(s);
  const second = Array.from(t);
  if (first.length !== second.length) return false;

  const counts = new Map();
  for (const character of first) {
    counts.set(character, (counts.get(character) || 0) + 1);
  }
  for (const character of second) {
    const count = counts.get(character) || 0;
    if (count === 0) return false;
    counts.set(character, count - 1);
  }
  return true;
}