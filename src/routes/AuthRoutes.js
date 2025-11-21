import   express  from 'express';
import { register } from '../controllers/AuthContorller.js';
import { verifyFirebaseToken } from '../middlewares/firebaseAuth.js';


const router = express.Router();


router.post('/register',verifyFirebaseToken , register);

export default router;
