import "./App.css";
import Lottery from "./Lottery";
import { sum } from "./helper";

function App() {
  // winCond == 15
  // let winCondition = (ticket) => {
  //   return sum(ticket) == 15;
  // };

  // winCond = all num must be equals
  // let winCondition = (ticket) => {
  //   return ticket.every((num) => num === ticket[0]);
  // };

  // windCond = first num should be zero
  let winCondition = (ticket) => {
    return ticket[0] === 0;
  };

  return (
    <>
      <Lottery n={3} winCondition={winCondition} />
    </>
  );
}

export default App;
