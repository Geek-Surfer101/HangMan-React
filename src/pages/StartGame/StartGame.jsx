import { useNavigate } from "react-router-dom";
import TextInputFormContainer from "../../components/TextInputForm/TextInputFormContainer";

function StartGame() {

    const navigator = useNavigate();

    function handleSubmit(value){
        navigator('/play', {state: {wordSelected: value}});
    }

    return (
        <div>
            <h1>Start Game</h1>
            <TextInputFormContainer onSubmit={handleSubmit}/>
        </div>
    );
}
export default StartGame;