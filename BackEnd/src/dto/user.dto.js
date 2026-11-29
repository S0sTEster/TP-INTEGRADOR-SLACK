class UserDTO {
    constructor (id, nombre, email, password, activo, fecha_creacion){
        this._id = id
        this.nombre = nombre
        this.email = email
        this.password = password
        this.activo = activo
        this.fecha_creacion = fecha_creacion
    }
}


export default UserDTO
