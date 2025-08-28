import { Component } from 'react';
import { FormRegister } from './FormRegister';

export class LoginPage extends Component {

  state = {
    userName: "",
    userType: "user"
  };

  handleUserNameChange = (value: string) => {
    this.setState({
      userName: value
    });
  };

  handleUserTypeChange = (value: "user" | "ia") => {
    this.setState({
      userType: value
    })
  }

  componentDidUpdate(){
    // console.log(this.state)
  }

  render() {
    return (
      <FormRegister 
        userName={this.state.userName}
        userType={this.state.userType as "ia" | "user"}
        handleUserNameChange={this.handleUserNameChange}
        handleUserTypeChange={this.handleUserTypeChange}
      />
    )
  }
}