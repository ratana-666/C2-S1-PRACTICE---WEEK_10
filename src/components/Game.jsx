import React, { useState } from "react";
import Entity from "./Entity";
import GameOver from "./GameOver";
// ----------------------------------------------------------------------------------------------------------
// HELPER FUNCTIONS
// ----------------------------------------------------------------------------------------------------------

// Generate a random values in the range {min, max}
function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Create an attack log
function createLogAttack(isPlayer, damage) {
  return {
    isPlayer: isPlayer,
    isDamage: true,
    text: ` takes ${damage} damages`,
  };
}

// Create a healing log
function createLogHeal(healing) {
  return {
    isPlayer: true,
    isDamage: false,
    text: ` heal ${healing} life points`,
  };
}

function Game() {
  // ----------------------------------------------------------------------------------------------------------
  // STATES & VARIABLES
  const[heroHealth, setHeroHealth] = useState(100);
  const[monsterHealth, setMonsterHealth] = useState(100);
  const[log , setlog] = useState([]);
  // ----------------------------------------------------------------------------------------------------------

  // ----------------------------------------------------------------------------------------------------------
  // BUTTONS EVENT FUNCTIONS
    const heroWin = () => {
    if(heroHealth > 0 && monsterHealth == 0){
      return 1;
    }else if(heroHealth == 0 && monsterHealth > 0){
      return -1;
    }else {
      return 0;
    }
  }
  // ----------------------------------------------------------------------------------------------------------


  // ----------------------------------------------------------------------------------------------------------
  // JSX FUNCTIONS
  let content;

  if (heroHealth === 0 || monsterHealth === 0) {
    content = <GameOver isHeroWin={heroWin()} />;
  } else {
    content = (
      <section id="controls">
        <button>ATTACK</button>
        <button>SPECIAL !</button>
        <button>HEAL</button>
        <button>KILL YOURSELF</button>
      </section>
    );
  }

  // ----------------------------------------------------------------------------------------------------------

  // ----------------------------------------------------------------------------------------------------------
  // MAIN  TEMPLATE
  // ----------------------------------------------------------------------------------------------------------
  return (
    <>
      <Entity name={"Hero"} health={heroHealth}></Entity>
      <Entity name={"Monster"} health={monsterHealth}></Entity>

      {content}
      

      
    </>
  );
}

export default Game;
