 import mongoose from "mongoose";
 import User from "../models/userModels.js";
 import bcrypt from "bcrypt";
 import jwt from 'jsonwebtoken'

export const signupUser = (req, res, next) => {
    User.find({ email: req.body.email })
      .exec()
      .then((user) => {
        if (user.length >= 1) {
          return res.status(403).json({
            message: "mail exists",
          });
        } else {
          bcrypt.hash(req.body.password, 10, (err, hash) => {
            if (err) {
              return res.status(500).json({
                error: err,
              });
            } else {
              const user = new User({
                _id: new mongoose.Types.ObjectId(),
                email: req.body.email,
                password: hash,
              });
              user
                .save()
                .then((result) => {
                  console.log(result);
                  res.status(201).json({
                    message: "User created",
                  });
                })
                .catch((e) => {
                  res.status(500).json({
                    error: e,
                  });
                });
            }
          });
        }
      });
}

export const signinUser = (req,res,next) => {
    User.find({email: req.body.email}).exec().then(user => {
      if(user.length < 1){
        return res.status(404).json({message: 'auth failed'})
      }
      bcrypt.compare(req.body.password, user[0].password, (err, result) => {
        if(err){
          return res.status(404).json({message: 'auth failed'})
        }
        if(result){
        const token =  jwt.sign({
            email: user[0].email,
            userId: user[0]._id
          }, process.env.JWT_SECRET_KEY, {
            expiresIn: '1h'
          })
          return res.status(200).json({
            message: 'auth succesfully',
            token: token
          })
        } else{
          return res.status(404).json({message: 'auth failed'})
        }
      })
    }).catch()
}

export const deleteUser = (req,res,next) => {
    User.deleteOne({_id: req.params.id}).exec().then(doc => {
        res.status(200).json({
            message: 'user deleted'
        })
    }).catch(e => {
        res.status(500).json({
            error: e
        })
    })
}