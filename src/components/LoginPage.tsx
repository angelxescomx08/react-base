import { Component } from 'react';

export class Greeting extends Component {



  render() {
    return <main>
      <form>
        <input type="text" />
        <select >
          <option value="user">
            Usuario
          </option>
          <option value="ia">
            IA
          </option>
        </select>
        <button>Ingresar</button>
      </form>
    </main>;
  }
}