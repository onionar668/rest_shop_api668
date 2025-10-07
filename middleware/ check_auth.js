import jwt from 'jsonwebtoken'

const checkAuth = (req, res ,next) => {
    try{
        const token = req.headers.authorization
        const decoded = jwt.verify(token.slice(7), process.env.JWT_SECRET_KEY)
        req.userData = decoded
        next()
    } catch(e){
        return res.status(404).json({
            message: 'auth failed'
        })
    }
}

export default checkAuth