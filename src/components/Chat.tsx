import { Component, type ReactNode } from 'react';
import { generateMessage } from '../utils/generateMessage';

export type Message = {
  userName: string,
  userType: "user" | "ia",
  message: string
}

export class Chat extends Component {

  state = {
    message: "",
    messages: [] 
  }

  handleMessageChange = (value: string) => {
    this.setState({
      message: value
    });
  };

  handleResetMessage = () => {
    this.setState({
      message: ""
    })
  }

  handleSendMessage = (message: Message) => {
    const response = generateMessage(message)

    const messageResponse: Message = {
      userName: "ia",
      userType: "ia",
      message: response
    }

    this.setState(() => ({
      messages: [...this.state.messages, message, messageResponse]
    }))
  }

  render(): ReactNode {
    return (
      <div>
        <div className='flex flex-col gap-5 mt-4'>
          {
            this.state.messages.map((message, i) => (
              <div key={i} className={`rounded-xl bg-amber-100 shadow-sm p-4 ${(message as Message).userType === "ia" ? "bg-blue-200" : "bg-amber-50"}`}>
                {(message as Message).userName}: {(message as Message).message}
              </div>
            ))
          }
        </div>
        <div>
          <form onSubmit={(event)=>{
            event.preventDefault();
            const message: Message = {
              message: this.state.message,
              userName: localStorage.getItem("userName") || "",
              userType: (localStorage.getItem("userType") as "ia" | "user") || "ia" 
            } 
            this.handleSendMessage(message);
            this.handleResetMessage();
          }}>
            <textarea 
              className='w-full border mt-8 p-4'
              placeholder='Escribe...'
              value={this.state.message}
              onChange={event=>{
                this.handleMessageChange(event.target.value)
              }}
            >

            </textarea>
            <button
            className='bg-blue-400 py-2 rounded-2xl text-white'
            type='submit'>
              Enviar
            </button>
          </form>
        </div>
      </div>
    )
  }
}