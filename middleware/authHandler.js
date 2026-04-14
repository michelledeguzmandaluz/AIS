// import jwt from "jsonwebtoken";
// import * as UserModel from "../models/UserModel.js";

// const authHandler = async (req, res, next) =>{
//     const {authorization} = req.headers;
//     if(!authorization){
//         res.status(401).json({
//             succes: false,
//             message:[
//                 {result: "You do not have permission to access the app."}
//             ]
//         })
// import * as UserModel from '../models/UserModel.js';


// const authHandler = async (req, res, next) => {
//     const { authorization } = req.headers;

//     if (!authorization) {
//         return res.status(401).json({
//             success: false,
//             message: [{ result: "You do not have permission to access the app." }]
//         });
//     }
//     const token = authorization.split('')[1];

//     try{
//         const {id} = jwt.verify(token, process.env.SECRET);
//     const token = authorization.split(" ")[1];

//     try {
//         const { id } = jwt.verify(token, process.env.SECRET);

//         const [user] = await UserModel.getUser(id);
//         //req.user.id;
//         if (!user) {
//             return res.status(401).json({
//                 success: false,
//                 message: [{ result: "User not found" }]
//             });
//         }

//         req.user = user.id;
//         next();
//     }catch(err){
//         res.status(401).json({
//             succes: false,
//             message: [
//                 {result: "Request is unauthorized"}
//             ]
//         })
//     } catch (err) {
//         return res.status(401).json({
//             success: false,
//             message: [{ result: "Request is unauthorized" }]
//         });
//     }
// }
// };

// export default authHandler;

import jwt from "jsonwebtoken";
import * as UserModel from "../models/UserModel.js";

const authHandler = async (req, res, next) => {
    const { authorization } = req.headers;

    if (!authorization) {
        return res.status(401).json({
            success: false,
            message: [{ result: "No authorization header provided" }]
        });
    }

    const token = authorization.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            success: false,
            message: [{ result: "Invalid token format" }]
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.SECRET);
        const id = decoded.id;

        const [user] = await UserModel.getUser(id);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: [{ result: "User not found" }]
            });
        }

        req.user = user; 
        next();

    } catch (err) {
        return res.status(401).json({
            success: false,
            message: [{ result: "Request is unauthorized" }]
        });
    }
};

export default authHandler;