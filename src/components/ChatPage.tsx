import { Component } from 'react';
import { Chat } from './Chat';

export class ChatPage extends Component {

  state = {
    userName: "angel",
    userType: "user"
  };

  render() {
    return (
      <main className='container w-full h-dvh flex justify-center items-center mx-auto'>
        <div className='w-full min-h-dvh'>
          <div className='bg-gray-200 p-2'>
            <p>
              Nombre: <span className='font-semibold'>{this.state.userName}</span>
            </p>
            <p>Rol:  <span className='font-semibold'>{this.state.userType}</span></p>
          </div>
          <Chat />
        </div>
      </main>
    )
  }
}