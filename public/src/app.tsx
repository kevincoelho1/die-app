import firebase from "firebase/compat/app";
import "firebase/compat/auth";

document.addEventListener("DOMContentLoaded", (event) => {
  const app = firebase.app();
});

function googleLogin() {
  const provider = new firebase.auth.GoogleAuthProvider();

  document.getElementById("login-button")?.addEventListener("click", googleLogin);
  
  firebase
    .auth()
    .signInWithPopup(provider)

    .then((result) => {
      const user = result.user;
      if (user) {
        document.write("User signed in with Google: " + user.email || "");
        console.log("User signed in with Google:", user);
      }
    })
    .catch((error) => {
      console.error("Error signing in with Google:", error);
    });

}

