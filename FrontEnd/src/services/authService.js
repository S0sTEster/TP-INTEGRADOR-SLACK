export async function login (email, password){
        const response_http = await fetch(
            'http://localhost:8080/api/auth/login',
            {
                method: 'POST',
                headers:{
                    'Content-Type':'application/json'
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            }
        )
        //Leemos el cuerpo de la respuesta como un JSON
        const response_body = await response_http.json()
        
        if(!response_body.ok){
            throw Error (response_body.message)
        }

        return response_body
}