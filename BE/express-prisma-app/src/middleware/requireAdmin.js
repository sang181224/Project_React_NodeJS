function requireAdmin(req, res, next){
    const user = req.user;
    console.log(user);
    //Kiểm tra user có tồn tại và có level là 1 (admin không)
    if(user && user.level === 1){
        next;
    } else {
        return res.status(403).json({message: "Access denied. Admin role required."})
    }

}
module.exports = requireAdmin;