import MaskedTextUtility from "./MaskedTextUtility";

/**
 * @param {string} text - The word to be guessed
 * @param {string[]} usedLetters - The array of letters that have been guessed so far
 * @returns {JSX.Element}
 */
function MaskedText({ text, usedLetters }) {
    const letters = MaskedTextUtility(text, usedLetters).split("");
    return (
        <>
            <div>
                {letters.map((letter, index) => {
                    return (
                        <span
                            key={`${index}-letter`}
                            className="inline-block mx-1"
                        >
                            {letter}
                        </span>
                    );
                })}
            </div>
        </>
    );
}

export default MaskedText;
