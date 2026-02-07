import { useState } from "react"

function App() {
  const [team, setTeam] = useState([])
  const [money, setMoney] = useState(100)
  const [zombieFighters, setZombieFighters] = useState([
  {
    id: 1,
    name: 'Survivor',
    price: 12,
    strength: 6,
    agility: 4,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/0c2d6b.png',
  },
  {
    id: 2,
    name: 'Scavenger',
    price: 10,
    strength: 5,
    agility: 5,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/033a16.png',
  },
  {
    id: 3,
    name: 'Shadow',
    price: 18,
    strength: 7,
    agility: 8,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/262c36.png',
  },
  {
    id: 4,
    name: 'Tracker',
    price: 14,
    strength: 7,
    agility: 6,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/3c1e70.png',
  },
  {
    id: 5,
    name: 'Sharpshooter',
    price: 20,
    strength: 6,
    agility: 8,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/4b2900.png',
  },
  {
    id: 6,
    name: 'Medic',
    price: 15,
    strength: 5,
    agility: 7,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5a1e02.png',
  },
  {
    id: 7,
    name: 'Engineer',
    price: 16,
    strength: 6,
    agility: 5,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5e103e.png',
  },
  {
    id: 8,
    name: 'Brawler',
    price: 11,
    strength: 8,
    agility: 3,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/67060c.png',
  },
  {
    id: 9,
    name: 'Infiltrator',
    price: 17,
    strength: 5,
    agility: 9,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/ac3220.png',
  },
  {
    id: 10,
    name: 'Leader',
    price: 22,
    strength: 7,
    agility: 6,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/e41f26.png',
  },
]
)
const [deletedFighters, setDeletedFighters] = useState([])
const filteredfighters = []

function handleAddFighter(fighter){
  if(money < fighter.price){
    console.log("Not enough money")
    return
  }
  //Adding the fighter to the team
  setTeam([...team, fighter])

  //Remove fighters from zombieFighters
const updatedZombies = zombieFighters.filter((zombie) => zombie.id !== fighter.id)

// My notes: (you can ignore)
// filters array without that fighter - it removes items from an array based on a condition. it CREATES a new array; it doesnt update the original one. 
// filter syntax -> array.filter((item) => condition)
// if condition is true, keep it. if its false, remove it. so here, if zombie.id is not equal to fighter, remove it. 

setZombieFighters(updatedZombies)

setMoney(money - fighter.price)
}


function handleRemoveFighter(fighter){
  const updatedTeam = team.filter(
    (member) => member.id !== fighter.id
  )
  setTeam(updatedTeam)

  setZombieFighters([...zombieFighters, fighter])

  setMoney(money + fighter.price)

}

// zombieFighters -> team = money decreases, but team -> zombieFighters, money increases. 
// Here, we are moving objects between arrays

const totalStrength = team.reduce(
  (sum, fighter) => sum + fighter.strength, 0
)

// My notes: (you can ignore)
// .reduce turns an array into a single value. 
// syntax: array.reduce((accumulator, currentItem) => {
// return newAccumulator }, startingValue. so here we're returning the newAccumulator with sum + fighter.strength, and 0 is the starting value. 

const totalAgility = team.reduce(
  (sum, fighter) => sum + fighter.agility, 0
)

  return (
    <>
    <h1>Available Zombie Fighters</h1>
      {zombieFighters.map((oneZombieFighter)=>
      <ul>
        <img src={oneZombieFighter.img}></img>
        <li>Name: {oneZombieFighter.name}</li>
        <li>Price: {oneZombieFighter.price}</li>
        <li>Strength: {oneZombieFighter.strength}</li>
        <li>Agility: {oneZombieFighter.agility}</li>
        <button onClick={() => handleAddFighter(oneZombieFighter)}>Add to Team </button>
      </ul>
    )}

    <h1>Current Money Value: {money}</h1>
    <h1>My Team: </h1>
    <ul>
      {team.map(fighter => (
        <li key={fighter.id}>{fighter.name}</li>
      ))}
    </ul>

    {team.length === 0 ? (
      <p>Pick some team members!</p>
    ) : (
      team.map((fighter) => (
        <ul key={fighter.id}>
          <img src={fighter.img}></img>
        <li>Name: {fighter.name}</li>
        <li>Price: {fighter.price}</li>
        <li>Strength: {fighter.strength}</li>
        <li>Agility: {fighter.agility}</li>
        <button onClick={() => handleRemoveFighter(fighter)}>Remove</button>
        </ul>
      ))
    )}
    <h2>Total Strength: {totalStrength}</h2>
    <h2>Total Agility: {totalAgility}</h2>
    </>
  )
}

export default App
