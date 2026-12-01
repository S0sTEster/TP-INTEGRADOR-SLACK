import User from "../models/user.model.js"

class UserRepository {

    async create(nombre, email, password) {
        return await User.create({ nombre: nombre, email: email, password: password })
    }

    async get() {
        const result = await User.find()
        return result
    }

    async getByCreationDate(min_date, max_date){
        const result = await User.find({
            fecha_creacion: {
                $gte: new Date(min_date),
                $lt: new Date(max_date)
            }
        })
        return result
    }

    async getByName(name){
        const result = await User.find({
            nombre: name, 
            activo: true
        })

        return result
    }

    async getBySearchTerm(term){
        const result = await User.find({
            nombre: {
                $regex: term,
                $options: 'i'
            }, 
            activo: true
        })
        .limit(5)

        return user
    }

    
   async getById (user_id){
        const result = await User.findById(user_id)
    
        return result
    }



    async softDeleteById(user_id){
        const result = await User.findByIdAndUpdate(user_id, {activo: false})
        console.log(result)
    }

    async deleteById (user_id){
        const result = await User.findByIdAndDelete(user_id)
        console.log(result)
    }
    
    async  getByEmail (email){
    
        const result = await User.findOne({email: email})
        return result
    } 

    async updateById (user_id, update_data) {
        return await User.findByIdAndUpdate(
            user_id,
            update_data
        )
    }
    
}

const user_repository = new UserRepository()

export default user_repository
