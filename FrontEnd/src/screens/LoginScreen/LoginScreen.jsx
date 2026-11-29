import React, { useState } from 'react'
import useForm from '../../hooks/useForm'
import { login } from '../../services/authService'

function LoginScreen() {

    const initial_state = {email: '', password: ''}
    const {formState, handleChangeInput} = useForm(initial_state)
        const [apiResponse,setApiResponse] = useState({response:null, error:null, loading:false})

    async function handleSubmit (event){
        event.preventDefault()
        console.log('Usuario intenta iniciar sesion', formState)
        try{
            const response = await login (formState.email,formState.password)

        }
        catch(error){
            setApiResponse({loading:false,error:error.message, response:null })

        }
    }
    
    console.log("[ESTADO CONSULTA LOGIN]:",apiResponse)

    return (
        <div>
            <h1>Inciar sesion</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="email">Email:</label>
                    <input 
                        name='email' 
                        id='email' 
                        type='email' 
                        value={formState.email} 
                        onChange={handleChangeInput} 
                    />
                </div>
                <div>
                    <label htmlFor="password">Password:</label>
                    <input 
                        name='password' 
                        id='password' 
                        type='password' 
                        value={formState.password} 
                        onChange={handleChangeInput} 
                    />
                </div>
                {
                apiResponse.error && !apiResponse.loading && <span style={{color:'red'}}>ERROR:{apiResponse.error }</span>
                }
                {
                apiResponse.loading
                ?<button type='submit' disabled={true }></button>
                :<button type='submit'>Iniciar sesion</button>
                }
            </form>
        </div>
    )

} 

export default LoginScreen