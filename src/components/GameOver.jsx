import React from 'react'

function GameOver({isHeroWin , restartGame}) {
  const text = () => {
    if(isHeroWin > 0){
      return "Hero Have won!"
    }else if(isHeroWin < 0){
      return "Monster Have won!"
    }else{
      return "the match draw!"      
    }
    }

  return (
    <div>
      <section className='container'>
        <h2>Game Over!</h2>
        <h3>{text()}</h3>
        <button onClick={restartGame}>Start new game</button>
      </section>
    </div>
  )
}

export default GameOver