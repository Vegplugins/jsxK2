import React from "react";
import Greeting from "./Greetings";
import Message from "./Message";
import Button from "./Button";

function App() {
  const handleButtonClick = () => {
    console.log("Кнопку було успішно натиснуто!");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      {}
      <Greeting name="Іван" />

      {}
      <Message text="Це твоє успішно виконане домашнє завдання з React." />

      {}
      <Button onClick={handleButtonClick} />
    </div>
  );
}

export default App;
