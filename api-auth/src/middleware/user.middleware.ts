import passport from "passport";


export const login = passport.authenticate('saml',{failureRedirect:'/'})
export const callback = passport.authenticate('saml',{failureRedirect:'/'})

export const callbacksuccess = (req:any,res:any)=>{
   res.redirect('/profile.html')
}

export const logout = (req:any,res:any)=>{
    req.logout(()=>{
        res.redirect('/');
    })
}
export const redirectUser = (req:any,res:any)=>{
        res.redirect('/profile.html');
}

export const checkAuth = (req:any,res:any)=>{
    if(!req.isAuthenticated()){
        return res.status(401).json({error:"Not Authenticated"});
    }
    res.json(req.user);
}
