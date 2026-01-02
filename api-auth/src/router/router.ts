import {Router} from 'express';
import { callback, callbacksuccess, checkAuth, login, logout } from '../middleware/user.middleware';

const userRouter = Router(); 

userRouter.get('/login',login );
userRouter.post('/saml/callback',callback,callbacksuccess);
userRouter.get('/me',checkAuth);
userRouter.get('/logout',logout);

export default userRouter;