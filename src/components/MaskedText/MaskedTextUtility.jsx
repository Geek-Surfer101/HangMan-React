function MaskedTextUtility(word, usedLetters) {
  // This function will return a string with all the characters of word that have been guessed so far
  usedLetters = usedLetters.map((letter) => letter.toUpperCase());
  const guessedLetters = new Set(usedLetters);
  const characters = word
    .toUpperCase()
    .split("")
    .map((char) => {
      if (guessedLetters.has(char)) {
        return char;
      }
      return "_";
    });
  return characters.join("");
}

export default MaskedTextUtility;