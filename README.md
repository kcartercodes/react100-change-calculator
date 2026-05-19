# Change Calculator

A React change calculator that determines the correct amount of change due based on the amount owed and the amount received. The app also breaks the change down into common U.S. currency denominations.

## Overview

This project was built as part of the React 100 curriculum. The goal was to practice React fundamentals, including controlled inputs, `useState`, click events, calculation logic, conditional output, and CSS styling.

Users can enter the amount due and the amount received, then click **Calculate** to display either the total change due or the additional amount owed. When change is due, the app displays the correct number of twenties, tens, fives, ones, quarters, dimes, nickels, and pennies.

## Features

- Amount due input
- Amount received input
- Calculate button
- Total change due message
- Additional money owed message
- Denomination breakdown for U.S. currency
- Controlled inputs using React state
- Calculation logic handled on button click
- Responsive CSS layout
- Required `data-testid` attributes for automated testing
- Passes all provided project tests

## Wireframe

A wireframe was created before coding to plan the layout, state, and event flow.

The planned layout included:

```text
<App />
└── Page Layout
    ├── Header
    ├── Input Panel
    │   ├── Amount Due Input
    │   ├── Amount Received Input
    │   └── Calculate Button
    └── Results Panel
        ├── Result Message
        └── Denomination Grid
            ├── Twenties
            ├── Tens
            ├── Fives
            ├── Ones
            ├── Quarters
            ├── Dimes
            ├── Nickels
            └── Pennies
```

The final app was built in `App.jsx` using React state, JSX markup, and CSS styling.

## How It Works

The app stores the user’s input and calculation results in React state.

```text
amountDue
amountReceived
message
change
```

The `amountDue` and `amountReceived` values are controlled inputs. When the user types into either field, React updates the matching state value.

When the user clicks **Calculate**, the app:

1. Converts the amount due and amount received into numbers.
2. Subtracts the amount due from the amount received.
3. Converts the difference into cents to avoid decimal precision issues.
4. Checks whether the customer paid enough.
5. Displays either the total change due or the additional amount owed.
6. Breaks the change into individual denominations.

The main change calculation uses cents instead of direct decimal math:

```text
changeDueInCents = Math.round((received - due) * 100)
```

Using cents helps avoid floating-point issues that can happen when working with money in JavaScript.

## Example: Change Due

If the user enters:

```text
Amount Due: 13.01
Amount Received: 20
```

The app displays:

```text
The total change due is $6.99
```

The denomination breakdown is:

```text
Twenties: 0
Tens: 0
Fives: 1
Ones: 1
Quarters: 3
Dimes: 2
Nickels: 0
Pennies: 4
```

## Example: Additional Money Owed

If the user enters:

```text
Amount Due: 90.85
Amount Received: 66.30
```

The app displays:

```text
Additional money owed is $24.55
```

The denomination breakdown resets to:

```text
Twenties: 0
Tens: 0
Fives: 0
Ones: 0
Quarters: 0
Dimes: 0
Nickels: 0
Pennies: 0
```

## Calculation Logic

The app calculates each denomination by dividing the remaining cents by the value of each bill or coin.

```text
Twenties = remaining cents / 2000
Tens = remaining cents / 1000
Fives = remaining cents / 500
Ones = remaining cents / 100
Quarters = remaining cents / 25
Dimes = remaining cents / 10
Nickels = remaining cents / 5
Pennies = remaining cents
```

After each denomination is calculated, the remainder is carried forward to the next smaller denomination.

Example using `$6.99`:

```text
699 cents
- 0 twenties
- 0 tens
- 1 five dollar bill = 500 cents
- 1 one dollar bill = 100 cents
- 3 quarters = 75 cents
- 2 dimes = 20 cents
- 0 nickels
- 4 pennies = 4 cents
```

Total:

```text
500 + 100 + 75 + 20 + 4 = 699 cents
```

## Technologies Used

- React
- JavaScript
- CSS
- Vite
- Vitest
- React Testing Library

## Getting Started

### Prerequisites

Make sure Node.js and npm are installed on your machine.

Check your versions with:

```bash
node -v
npm -v
```

### Installation

Install project dependencies:

```bash
npm install
```

### Run the Development Server

Start the local development server:

```bash
npm run dev
```

Open the app in your browser:

```text
http://localhost:5173/
```

### Run Tests

Run the provided test suite:

```bash
npm test
```

## Testing

The project includes automated tests that verify the required functionality.

The tests check that:

- The app loads successfully
- The page includes the correct `h1` heading
- The amount due input exists
- The amount received input exists
- The calculate button exists
- Total change due is calculated correctly
- Additional money owed is calculated correctly
- Individual denominations are calculated correctly

Current status:

```text
8 passing tests
0 failing tests
```

## Project Structure

```text
react100-change-calculator-project
├── public
├── src
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── tests
│   └── main.test.jsx
├── index.html
├── package.json
└── README.md
```

## What I Learned

This project helped reinforce several important React concepts:

- How to build a UI from a wireframe
- How to use controlled inputs
- How to store form data with `useState`
- How to bind a click event to a function
- How to update the UI based on state changes
- How to avoid decimal issues when calculating money
- How to structure code so automated tests can verify the app

## Project Status

Complete. The app meets the project requirements and passes all provided tests.

## Author

Kenneth Carter