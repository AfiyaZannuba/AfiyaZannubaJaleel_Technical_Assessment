import { useState } from 'react'

const Fibonacci = () => {
  const [rows, setRows] = useState('')
  const [columns, setColumns] = useState('')
  const [sequence, setSequence] = useState([])
  const [error, setError] = useState('')

  const generateFibonacci = (count) => {
    const numbers = []

    for (let i = 0; i < count; i++) {
      if (i === 0) {
        numbers.push(0)
      } else if (i === 1) {
        numbers.push(1)
      } else {
        numbers.push(numbers[i - 1] + numbers[i - 2])
      }
    }

    return numbers
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const rowCount = Number(rows)
    const columnCount = Number(columns)

    if (
      !Number.isInteger(rowCount) ||
      !Number.isInteger(columnCount) ||
      rowCount <= 0 ||
      columnCount <= 0
    ) {
      setError('Rows and Columns must be positive whole numbers.')
      setSequence([])
      return
    }

    const totalNumbers = rowCount * columnCount

    setError('')
    setSequence(generateFibonacci(totalNumbers))
  }

  return (
    <div className="fibonacci-container">
      <h1>Fibonacci Challenge</h1>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="rows">Rows</label>

          <input
            id="rows"
            type="number"
            min="1"
            value={rows}
            onChange={(event) => setRows(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="columns">Columns</label>

          <input
            id="columns"
            type="number"
            min="1"
            value={columns}
            onChange={(event) => setColumns(event.target.value)}
            required
          />
        </div>

        <button type="submit">
          Generate
        </button>
      </form>

      {error && (
        <p className="error">
          {error}
        </p>
      )}

      {sequence.length > 0 && (
        <table className="fibonacci-table">
          <tbody>
            {Array.from(
              { length: Number(rows) },
              (_, rowIndex) => (
                <tr key={rowIndex}>
                  {Array.from(
                    { length: Number(columns) },
                    (_, columnIndex) => {
                      const index =
                        rowIndex * Number(columns) + columnIndex

                      return (
                        <td key={columnIndex}>
                          {sequence[index]}
                        </td>
                      )
                    }
                  )}
                </tr>
              )
            )}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default Fibonacci