import { useState } from 'react'
import './App.css'

function App() {
  const [amountDue, setAmountDue] = useState('')
  const [amountReceived, setAmountReceived] = useState('')
  const [message, setMessage] = useState('Total Change Due: $0.00')

  const [change, setChange] = useState({
    twenties: 0,
    tens: 0,
    fives: 0,
    ones: 0,
    quarters: 0,
    dimes: 0,
    nickels: 0,
    pennies: 0,
  })

  const handleCalculate = () => {
    const due = Number(amountDue)
    const received = Number(amountReceived)

    const changeDueInCents = Math.round((received - due) * 100)

    if (changeDueInCents < 0) {
      const amountOwed = Math.abs(changeDueInCents) / 100

      setMessage(`Additional money owed is $${amountOwed.toFixed(2)}`)

      setChange({
        twenties: 0,
        tens: 0,
        fives: 0,
        ones: 0,
        quarters: 0,
        dimes: 0,
        nickels: 0,
        pennies: 0,
      })

      return
    }

    let remainingCents = changeDueInCents

    const twenties = Math.floor(remainingCents / 2000)
    remainingCents %= 2000

    const tens = Math.floor(remainingCents / 1000)
    remainingCents %= 1000

    const fives = Math.floor(remainingCents / 500)
    remainingCents %= 500

    const ones = Math.floor(remainingCents / 100)
    remainingCents %= 100

    const quarters = Math.floor(remainingCents / 25)
    remainingCents %= 25

    const dimes = Math.floor(remainingCents / 10)
    remainingCents %= 10

    const nickels = Math.floor(remainingCents / 5)
    remainingCents %= 5

    const pennies = remainingCents

    setMessage(`The total change due is $${(changeDueInCents / 100).toFixed(2)}`)

    setChange({
      twenties,
      tens,
      fives,
      ones,
      quarters,
      dimes,
      nickels,
      pennies,
    })
  }

  return (
    <main className="app">
      <section className="container">
        <header className="app-header">
          <h1>Change Calculator</h1>
          <p>Enter the total due and amount received to calculate exact change.</p>
        </header>

        <section className="calculator-layout">
          <section className="input-panel">
            <h2>Enter Information</h2>

            <div className="form-group">
              <label htmlFor="amountDue">How much is due?</label>
              <input
                id="amountDue"
                data-testid="amountDue"
                type="text"
                value={amountDue}
                onChange={(event) => setAmountDue(event.target.value)}
                placeholder="0.00"
              />
            </div>

            <div className="form-group">
              <label htmlFor="amountReceived">How much was received?</label>
              <input
                id="amountReceived"
                data-testid="amountReceived"
                type="text"
                value={amountReceived}
                onChange={(event) => setAmountReceived(event.target.value)}
                placeholder="0.00"
              />
            </div>

            <button
              data-testid="calculate"
              type="button"
              onClick={handleCalculate}
            >
              Calculate
            </button>
          </section>

          <section className="results-panel">
            <div className="result-alert">
              {message}
            </div>

            <section className="denomination-grid">
              <div className="denomination-card">
                <h3>Twenties</h3>
                <p data-testid="twenties">{change.twenties}</p>
              </div>

              <div className="denomination-card">
                <h3>Tens</h3>
                <p data-testid="tens">{change.tens}</p>
              </div>

              <div className="denomination-card">
                <h3>Fives</h3>
                <p data-testid="fives">{change.fives}</p>
              </div>

              <div className="denomination-card">
                <h3>Ones</h3>
                <p data-testid="ones">{change.ones}</p>
              </div>

              <div className="denomination-card">
                <h3>Quarters</h3>
                <p data-testid="quarters">{change.quarters}</p>
              </div>

              <div className="denomination-card">
                <h3>Dimes</h3>
                <p data-testid="dimes">{change.dimes}</p>
              </div>

              <div className="denomination-card">
                <h3>Nickels</h3>
                <p data-testid="nickels">{change.nickels}</p>
              </div>

              <div className="denomination-card">
                <h3>Pennies</h3>
                <p data-testid="pennies">{change.pennies}</p>
              </div>
            </section>
          </section>
        </section>
      </section>
    </main>
  )
}

export default App