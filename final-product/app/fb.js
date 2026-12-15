// Firebase helpers shared by the recruiter pages and the team dashboard.
// Recruiters and Contrario's team both sign in with email + password. Team accounts need
// code 2244 and use a separate session, so a team login never signs a recruiter out.
(function () {
  const app = firebase.initializeApp(window.FB_CONFIG);
  const auth = app.auth();
  const db = app.firestore();
  const ts = () => firebase.firestore.FieldValue.serverTimestamp();
  const ready = new Promise(res => { const off = auth.onAuthStateChanged(u => { off(); res(u); }); });

  const MESSAGES = {
    'auth/email-already-in-use': 'An account with this email already exists. Log in instead.',
    'auth/invalid-email': 'Enter a valid email address.',
    'auth/weak-password': 'Use a password with at least 6 characters.',
    'auth/missing-password': 'Enter your password.',
    'auth/invalid-credential': 'Email or password is incorrect.',
    'auth/wrong-password': 'Email or password is incorrect.',
    'auth/user-not-found': 'No account with that email. Create one with your invite code.',
    'auth/too-many-requests': 'Too many tries. Wait a minute and try again.',
    'auth/network-request-failed': 'No connection. Check your internet and try again.',
    'team/not-member': 'This email isn’t a Contrario team account. Recruiters log in on the recruiter page.'
  };
  const friendly = e => MESSAGES[e && e.code] || 'Something went wrong. Please try again.';

  async function logEvent(user, event, extra) {
    try {
      await db.collection('logins').add(Object.assign({
        uid: user.uid, email: user.email || '', event, at: ts(),
        device: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? 'Phone' : 'Computer'
      }, extra || {}));
    } catch (e) {}
  }

  async function signUp(name, email, password) {
    const cred = await auth.createUserWithEmailAndPassword(email, password);
    await cred.user.updateProfile({ displayName: name });
    await db.collection('users').doc(cred.user.uid).set({
      name, email, createdAt: ts(), lastLoginAt: ts(), loginCount: 1, interviewStatus: 'Not started'
    });
    await logEvent(cred.user, 'Account created', { name });
    return cred.user;
  }

  async function logIn(email, password) {
    const cred = await auth.signInWithEmailAndPassword(email, password);
    try {
      await db.collection('users').doc(cred.user.uid).update({
        lastLoginAt: ts(), loginCount: firebase.firestore.FieldValue.increment(1)
      });
    } catch (e) {}
    await logEvent(cred.user, 'Logged in');
    return cred.user;
  }

  async function logOut() { try { await auth.signOut(); } catch (e) {} }

  async function getProfile(uid) {
    try { const d = await db.collection('users').doc(uid).get(); return d.exists ? d.data() : null; }
    catch (e) { return null; }
  }

  async function hasInterview(uid) {
    try { const d = await db.collection('interviews').doc(uid).get(); return d.exists; }
    catch (e) { return false; }
  }

  // One interview per account: the database rules refuse a second write.
  async function saveInterview(uid, data) {
    await db.collection('interviews').doc(uid).set(Object.assign({}, data, { uid, submittedAt: ts() }));
    try { await db.collection('users').doc(uid).update({ interviewStatus: 'Submitted', interviewAt: ts() }); } catch (e) {}
  }

  // ---- Contrario team accounts (separate session from recruiters) ----
  let teamApp = null;
  function teamAuth() { if (!teamApp) teamApp = firebase.initializeApp(window.FB_CONFIG, 'team'); return teamApp.auth(); }
  const teamReady = () => new Promise(r => { const off = teamAuth().onAuthStateChanged(u => { off(); r(u); }); });
  async function isTeamMember(user) {
    try { const d = await teamApp.firestore().collection('team').doc(user.uid).get(); return d.exists ? d.data() : null; }
    catch (e) { return null; }
  }
  async function teamSignUp(name, email, password) {
    const ta = teamAuth();
    const cred = await ta.createUserWithEmailAndPassword(email, password);
    await cred.user.updateProfile({ displayName: name });
    await teamApp.firestore().collection('team').doc(cred.user.uid).set({ name, email, code: '2244', createdAt: ts(), lastLoginAt: ts() });
    return cred.user;
  }
  async function teamLogIn(email, password) {
    const cred = await teamAuth().signInWithEmailAndPassword(email, password);
    const member = await isTeamMember(cred.user);
    if (!member) { await teamAuth().signOut(); const e = new Error('not team'); e.code = 'team/not-member'; throw e; }
    try { await teamApp.firestore().collection('team').doc(cred.user.uid).update({ lastLoginAt: ts() }); } catch (e) {}
    return cred.user;
  }
  async function teamLogOut() { try { await teamAuth().signOut(); } catch (e) {} }
  // Returns the signed-in team member's session, or null if nobody on the team is signed in.
  async function team() {
    const u = await teamReady();
    if (!u || u.isAnonymous) return null;
    const member = await isTeamMember(u);
    if (!member) return null;
    return { auth: teamAuth(), db: teamApp.firestore(), user: u, member };
  }

  window.FB = { app, auth, db, ready, ts, friendly, signUp, logIn, logOut, logEvent, getProfile, hasInterview, saveInterview, team, teamSignUp, teamLogIn, teamLogOut };
})();
