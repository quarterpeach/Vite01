import * as cowsay from "cowsay"
import { useState } from "react"


function App() {
  // const [selCow, setSelCow] = useState('')
  const [sayObj, setSayObj] = useState({
    text: 'Hello, CC21',
    cow: cowsay['']
  })
  const [inpText, setInpText] = useState('')

  const hdlCowChange = e => {
    setSayObj({...sayObj, cow: cowsay[e.target.value]})
  }
  const hdlSubmit = e => {
    e.preventDefault()
    setSayObj({...sayObj, text : inpText})
    setInpText('')
  }
  return (
    <>
      <h1>Codecamp21</h1>
      <hr />
      <form onSubmit={hdlSubmit}>
        <select onChange={hdlCowChange}>
          <option disabled>Select Character</option>
          {Object.keys(cowsay).map(el=>(
            <option key={el}>{el}</option>
          ))}
        </select>
        <br />
        <br />
        <label>
          <input onChange={e => setInpText(e.target.value)}
            value={inpText}
          />
        </label>

        <button>Say it</button>
      </form>
      <div>
        <pre>
          {cowsay.say(sayObj)}
        </pre>
      </div>
      <hr />
      <pre>
        {JSON.stringify(Object.keys(cowsay), null, 2)}
      </pre>
    </>
  )
}

export default App


// let text="Hello, React"
// console.log(cowsay.say({ text: text }))

// console.dir(cowsay)

// const sayObj = cowsay.say({
//   text: "Codecamp21 narak",
//   eyes: "Oo",
//   tongue: "U",
//   cow: cowsay.BANANA
// })

// console.log(sayObj)