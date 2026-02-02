<!-- Firebase SDK (compat version, paling aman) -->
<script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-auth-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore-compat.js"></script>

<script>
  const firebaseConfig = {
    apiKey: "AIzaSyDNpS9ZXYcWZK4f_BkdJpaKntkOMd8ofuk",
    authDomain: "bank-sampah-sutra-ungu-rw-04.firebaseapp.com",
    projectId: "bank-sampah-sutra-ungu-rw-04",
    storageBucket: "bank-sampah-sutra-ungu-rw-04.firebasestorage.app",
    messagingSenderId: "595983917766",
    appId: "1:595983917766:web:cf2721c660b2a3d0ca6dc7"
  };

  // AKTIFKAN FIREBASE
  firebase.initializeApp(firebaseConfig);

  // BIKIN GLOBAL BIAR BISA DIPAKAI DI MANA-MANA
  window.auth = firebase.auth();
  window.db = firebase.firestore();
</script>
