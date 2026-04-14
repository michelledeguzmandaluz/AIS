import * as UserModel from "../models/UserModel.js";

export const register = async (req,res, next) =>{
    const {
        name,
        birthdate,
        address,
        program,
        studentStatus,
        email,
        password}= req.body;

    try{
        const user=await UserModel.createUser(name, email, password);
        res.status(201).json({sucess: true, message: [{result: "A new account has been created!"}

        ]
    });  

    }catch(e){
        console.log(e),
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}




export const login = async (req,res) =>{
    const {email, password} = req.body;

    try{
        const token =await UserModel.login(email, password);
        res.status(201).json({sucess: true, message: [{result: "Login Successful!", token}

        ]
    });  

    }catch(e){
        console.log(e),
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}

export default { register, login };
