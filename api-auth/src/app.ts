import './config/config';
import express from 'express';
import session from 'express-session'
import bodyParser from 'body-parser';
import userRouter from './router/router';
import './middleware/passport.middleware';
import passport  from 'passport';
import {PORT} from './config/config'

const app = express();
app.set('trust proxy', true);
app.use(express.static('public'));
app.use(bodyParser.urlencoded(({extended:false})))
app.use((req, _res, next) => {
  console.log({
    protocol: req.protocol,
    host: req.headers.host,
    forwardedProto: req.headers['x-forwarded-proto']
  });
  next();
});

app.use(
    session({
        secret:'saml-ts-secret',
        resave:false,
        saveUninitialized:true
    })
)
app.use(passport.initialize());
app.use(passport.session());
app.get('/health', (_req, res) => {
  res.send('OK');
});
app.use('/user',userRouter)
app.listen(PORT,()=>{
 console.log('SAML TS prototype running on port:',PORT);
})