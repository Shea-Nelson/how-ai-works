export function WeightFileTable() {
  return (
    <div className="weight-files">
      <div className="table-wrap">
        <table className="data-table">
          <caption>Single-layer perceptron: a model file of three numbers</caption>
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Role</th>
              <th scope="col">Value</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="mono">w₁</td>
              <td>Weight on input x₁</td>
              <td className="mono">1.00</td>
            </tr>
            <tr>
              <td className="mono">w₂</td>
              <td>Weight on input x₂</td>
              <td className="mono">1.00</td>
            </tr>
            <tr>
              <td className="mono">b</td>
              <td>Bias on the output neuron</td>
              <td className="mono">−0.40</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <caption>Tiny multilayer XOR net: still just a table of weights and biases</caption>
          <thead>
            <tr>
              <th scope="col">Connection</th>
              <th scope="col">Count</th>
              <th scope="col">What the file stores</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Input → 4 hidden neurons</td>
              <td>8 weights</td>
              <td>Two inputs, each wired to four hidden units</td>
            </tr>
            <tr>
              <td>Hidden biases</td>
              <td>4 biases</td>
              <td>One offset per hidden neuron</td>
            </tr>
            <tr>
              <td>Hidden → output</td>
              <td>4 weights</td>
              <td>Each hidden neuron votes on the answer</td>
            </tr>
            <tr>
              <td>Output bias</td>
              <td>1 bias</td>
              <td>The last threshold shift</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
