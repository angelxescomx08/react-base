import { useNavigate } from "react-router";

type Props = {
  userName: string;
  userType: "ia" | "user";
  handleUserNameChange: (value:string)=>void;
  handleUserTypeChange: (value:"ia" | "user")=>void;
}

export const FormRegister = ({ 
  userName, userType, handleUserNameChange, handleUserTypeChange 
}: Props) => {

  const navigate = useNavigate()

  return (
    <main 
      className='container w-full h-dvh flex justify-center items-center mx-auto'
      onSubmit={(event)=>{
        event.preventDefault();
        localStorage.setItem("userName", userName);
        localStorage.setItem("userType", userType);
        if(!userName)return;
        navigate("/chat")
      }}
      >
      <form className='w-96 bg-amber-50 shadow-2xl flex flex-col gap-5 rounded-2xl p-5'>
        <input 
          type="text" 
          className='border rounded-xl px-4 py-1' 
          placeholder='nombre de usuario'
          value={userName}
          onChange={(event)=> {
            handleUserNameChange(event.target.value)
          }}
        />
        <select 
          className='border rounded-xl px-4 py-1'
          value={userType}
          onChange={event => {
            handleUserTypeChange(event.target.value as "user" | "ia")
          }}
        >
          <option value="user">
            Usuario
          </option>
          <option value="ia">
            IA
          </option>
        </select>
        <button type='submit' className='bg-blue-400 py-2 rounded-2xl text-white'>
          Ingresar
        </button>
      </form>
    </main>
  )
}
