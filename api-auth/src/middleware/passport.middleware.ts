import passport from "passport"
const SamlStrategy = require('passport-saml').Strategy;
import { SSO_CALLBACKURL, SSO_CERT, SSO_ENTRY_POINT, SSO_ISSUER } from "../config/config";

passport.serializeUser((user:any,done)=>done(null,user));
passport.deserializeUser((user:any,done)=>done(null,user));

const samlStrategy = new SamlStrategy({
    entryPoint:SSO_ENTRY_POINT,
    issuer: SSO_ISSUER,
    callbackUrl:SSO_CALLBACKURL,
    cert: SSO_CERT,
    validateInResponseTo: false,
    disableRequestedAuthnContext:true,
    debug: true
},(profile:any,done:any)=>{
    return done(null,profile);
})

passport.use(samlStrategy);


