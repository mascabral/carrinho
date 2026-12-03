// Ligação do app ao Firebase (para o carrinho compartilhado entre até 6 celulares).
// Enquanto estiver null, o app funciona só no próprio celular.
// Cole aqui o objeto "firebaseConfig" que o Firebase mostra ao registrar o app Web (veja LEIAME.md).
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyAg8a8ea8rPyHXanoLF6mbpBYBjfwxHRxM",
  authDomain: "carrinho-compras-23301.firebaseapp.com",
  projectId: "carrinho-compras-23301",
  storageBucket: "carrinho-compras-23301.firebasestorage.app",
  messagingSenderId: "457067069831",
  appId: "1:457067069831:web:ad8cb53b9b2c4a05cc9322"
};

/* Exemplo do formato:
window.FIREBASE_CONFIG = {
  apiKey: "...",
  authDomain: "seu-projeto.firebaseapp.com",
  projectId: "seu-projeto",
  storageBucket: "seu-projeto.appspot.com",
  messagingSenderId: "...",
  appId: "..."
};
*/
