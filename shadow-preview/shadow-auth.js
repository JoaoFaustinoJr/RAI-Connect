// Shadow authentication module. No Connect dependencies or fallback.
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth, setPersistence, inMemoryPersistence, signInWithEmailAndPassword, signOut, sendEmailVerification } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
const config = Object.freeze({
 apiKey: "AIzaSyBVBhiZyCnLslPiDO8LspxSMX8BEPCfDlI",
 authDomain: "rai-shadow-d32b5.firebaseapp.com",
 projectId: "rai-shadow-d32b5",
 appId: "1:1045622425426:web:51740b830faf04601e9c8b"
});
const app = initializeApp(config, "rai-shadow-exclusive");
const auth = getAuth(app);
const ready = setPersistence(auth, inMemoryPersistence);
let generation = 0;
export async function login(email,password) {
 const attempt = ++generation;
 await ready;
 const result = await signInWithEmailAndPassword(auth,email,password);
 if (attempt !== generation || document.hidden || !result.user.emailVerified) {
   await signOut(auth);
   throw new Error("Acesso não autorizado ou email não verificado.");
 }
 return Object.freeze({uid:result.user.uid});
}
export async function requestVerification(email,password) {
 await ready;
 try {
  const result = await signInWithEmailAndPassword(auth,email,password);
  if (!result.user.emailVerified) await sendEmailVerification(result.user);
 } finally { await lock(); }
}
export async function lock() { generation++; await ready; await signOut(auth); }
document.addEventListener("visibilitychange",()=>{if(document.hidden)void lock().catch(()=>{});});
window.addEventListener("pagehide",()=>{void lock().catch(()=>{});});
