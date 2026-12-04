import {firebaseConfig as C, REQUIRE_LOGIN} from './firebase-config.js';
const B = 'https://www.gstatic.com/firebasejs/10.12.2/';
const IZ = window.IZ = {configured: !!C.apiKey && !C.apiKey.startsWith('ISI'), required: false, loading: true, user: null, profile: null};
const emit = () => dispatchEvent(new Event('iz-auth'));
if (!IZ.configured) { IZ.loading = false; emit(); }
else {
  try {
    const [ap, au, fs] = await Promise.all([import(B + 'firebase-app.js'), import(B + 'firebase-auth.js'), import(B + 'firebase-firestore.js')]);
    const app = ap.initializeApp(C), auth = au.getAuth(app), db = fs.getFirestore(app);
    auth.languageCode = 'id';
    IZ.required = REQUIRE_LOGIN;
    const ref = u => fs.doc(db, 'users', u.uid);
    const base = (u, name) => ({name: name || u.displayName || '', email: u.email, plan: 'free', avatar: 0, createdAt: fs.serverTimestamp()});
    IZ.signUp = async (name, email, pw) => {
      const c = await au.createUserWithEmailAndPassword(auth, email, pw);
      await au.updateProfile(c.user, {displayName: name});
      await fs.setDoc(ref(c.user), base(c.user, name));
      IZ.profile = {name, plan: 'free', avatar: 0}; emit();
    };
    IZ.signIn = (e, p) => au.signInWithEmailAndPassword(auth, e, p);
    IZ.google = async () => {
      const c = await au.signInWithPopup(auth, new au.GoogleAuthProvider());
      if (!(await fs.getDoc(ref(c.user))).exists()) await fs.setDoc(ref(c.user), base(c.user));
    };
    IZ.reset = e => au.sendPasswordResetEmail(auth, e);
    IZ.signOut = () => au.signOut(auth);
    IZ.saveProfile = async d => { if (IZ.user) try { await fs.updateDoc(ref(IZ.user), d); } catch (e) {} };
    au.onAuthStateChanged(auth, async u => {
      IZ.user = u; IZ.profile = null;
      if (u) try { const s = await fs.getDoc(ref(u)); IZ.profile = s.exists() ? s.data() : null; } catch (e) {}
      IZ.loading = false; emit();
    });
  } catch (e) { console.error(e); IZ.configured = false; IZ.loading = false; emit(); }
}
