import React, { useState } from "react";
import Entity from "./Entity";
import GameOver from "./GameOver";
import Log from "./Log";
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
    text: ` heals ${healing} life points`,
  };
}

function Game() {
  // ----------------------------------------------------------------------------------------------------------
  // STATES & VARIABLES
  const [heroHealth, setHeroHealth] = useState(100); // FIXED: Start at 100
  const [monsterHealth, setMonsterHealth] = useState(100); // FIXED: Start at 100
  const [logs, setLogs] = useState([]); // FIXED: Consistent naming (capital L)
  const [btnClick, setBtnClick] = useState(0);
  
  // ----------------------------------------------------------------------------------------------------------

  // ----------------------------------------------------------------------------------------------------------
  // BUTTONS EVENT FUNCTIONS
  const heroWin = () => {
    if(heroHealth > 0 && monsterHealth === 0){
      return 1;
    }else if(heroHealth === 0 && monsterHealth > 0){
      return -1;
    }else {
      return 0;
    }
  }

  const attackbnt = () => {
    const heroDamage = getRandomValue(5,12);
    const monsterDamage = getRandomValue(5,12);

    const newHeroHealth = Math.max(0, heroHealth - monsterDamage);
    const newMonsterHealth = Math.max(0, monsterHealth - heroDamage);
    setHeroHealth(newHeroHealth);
    setMonsterHealth(newMonsterHealth);

    const newLogs = [...logs, createLogAttack(true, heroDamage), createLogAttack(false, monsterDamage)];
    setLogs(newLogs);

    setBtnClick(btnClick+1);
  }

  const healbtn = () => {
    const heroHeal = getRandomValue(8,12);
    const monsterDamage = getRandomValue(5,12);

    const newHeroHealth = Math.min(100, heroHealth + heroHeal - monsterDamage);
    setHeroHealth(newHeroHealth);
    
    const newLogs = [...logs, createLogHeal(heroHeal), createLogAttack(false, monsterDamage)];
    setLogs(newLogs);

    setBtnClick(btnClick+1);
  }

  const killMyself = () => {
    setHeroHealth(0);
    setBtnClick(0);
    const newLogs = [...logs,
      {
        isPlayer: true,
        isDamage: true,
        text: ` kills themselves!`
      }
    ];
    setLogs(newLogs);
  }

  const specialAttack = () => {
    if(btnClick >= 3){ // FIXED: Should be >= 3, not > 3
      const heroDamage = getRandomValue(12, 20); // FIXED: Make special attack stronger
      const monsterDamage = getRandomValue(5,12);

      const newHeroHealth = Math.max(0, heroHealth - monsterDamage);
      const newMonsterHealth = Math.max(0, monsterHealth - heroDamage);
      setHeroHealth(newHeroHealth);
      setMonsterHealth(newMonsterHealth);

      // FIXED: Add logs for special attack
      const newLogs = [...logs,
        {
          isPlayer: true,
          isDamage: true,
          text: ` uses SPECIAL ATTACK and deals ${heroDamage} damages!`
        },
        createLogAttack(false, monsterDamage)
      ];
      setLogs(newLogs);

      setBtnClick(0);
    }
  }

  // ----------------------------------------------------------------------------------------------------------

  // ----------------------------------------------------------------------------------------------------------
  // JSX FUNCTIONS
  let content;  
  function restartGame(){
    setHeroHealth(100);
    setMonsterHealth(100);
    setBtnClick(0);
    setLogs([]); // FIXED: Clear logs when restarting
  }

  if (heroHealth === 0 || monsterHealth === 0) {
    content = <GameOver isHeroWin={heroWin()} restartGame={restartGame} />;
  } else {
    content = (
      <section id="controls">
        <button onClick={() => attackbnt()} >ATTACK</button>
        <button onClick={() => specialAttack()} disabled={btnClick < 3} >SPECIAL !</button>
        <button onClick={() => healbtn()}>HEAL</button>
        <button onClick={() => killMyself()}>KILL YOURSELF</button>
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
     
      <Log logs={logs}></Log>
      
    </>
  );
}

export default Game;