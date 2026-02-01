// Presentation component
import TextInput from "../TextInput/TextInput";
import Button from "../Button/Button";
import { useState } from "react";

function TextInputForm({
  handleFormSubmit,
  handleTextInputChange,
  value,
  inputType,
  setInputType,
}) {
  const [toggle, setToggle] = useState(false);
  return (
    <form className="flex items-end" onSubmit={handleFormSubmit}>
      <div className="mr-2 flex-1">
        <TextInput
          label="Enter a word or phrase"
          type={inputType}
          value={value}
          onChange={handleTextInputChange}
        />
      </div>

      <div>
        <Button
          styleType="warning"
          style={{ backgroundColor: "blue" }}
          text={inputType === "password" ? "Show" : "Hide"}
          onClickHandler={() =>
            setInputType(inputType === "password" ? "text" : "password")
          }
        />
      </div>

      <div>
        <Button text="OK" buttonType="submit" />
      </div>

      <div>
        <button
          onClick={(event) => {
            event.preventDefault();
            setToggle(!toggle);
          }}
          style={{ backgroundColor: toggle ? "red" : "blue" }}
        >
          Hey
        </button>
      </div>
    </form>
  );
}

export default TextInputForm;
