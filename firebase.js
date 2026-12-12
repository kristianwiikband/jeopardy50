import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {getAuth,signInAnonymously,signInWithEmailAndPassword,onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import {getDatabase,ref,set,update,onValue,runTransaction} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-database.js';
const app=initializeApp({apiKey:'AIzaSyBM-L5tBmVJwVmLdPwJdiQq7yzf2w9QXVI',authDomain:'jeopardy50ak.firebaseapp.com',projectId:'jeopardy50ak',databaseURL:'https://jeopardy50ak-default-rtdb.europe-west1.firebasedatabase.app',appId:'1:1084842308072:web:e0ac84b35023fc3d9c345d'});
const auth=getAuth(app),db=getDatabase(app),game=ref(db,'game'),host='rNPE5LW5Ozgf41ESFVVouHwYg403';
export {auth,db,game,host,ref,set,update,onValue,runTransaction,signInAnonymously,signInWithEmailAndPassword,onAuthStateChanged};
