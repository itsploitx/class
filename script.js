// Import Firebase SDK (ES Modules)
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { 
    getFirestore, collection, addDoc, onSnapshot, query, orderBy, serverTimestamp 
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

// Your Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyBpSnjIy9HMCpGzzgv4Om1JWJ1nsfLUAk8",
  authDomain: "class-e7c23.firebaseapp.com",
  projectId: "class-e7c23",
  storageBucket: "class-e7c23.firebasestorage.app",
  messagingSenderId: "220230462885",
  appId: "1:220230462885:web:29875d4c9f2eb6dab0cc4c",
  measurementId: "G-D5VZQY307Y"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const postForm = document.getElementById("postForm");
const postsDiv = document.getElementById("posts");


postForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = document.getElementById("title").value.trim();
    const content = document.getElementById("content").value.trim();

    if (!title || !content) {
        alert("Please fill in both fields!");
        return;
    }

    try {
        await addDoc(collection(db, "posts"), {
            title: title,
            content: content,
            createdAt: serverTimestamp()
        });
        postForm.reset();
    } catch (error) {
        console.error("Error adding post: ", error);
    }
});

// Real-time display
const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
onSnapshot(q, (snapshot) => {
    postsDiv.innerHTML = "";
    snapshot.forEach((doc) => {
        const post = doc.data();
        postsDiv.innerHTML += `
            <div class="post">
                <h2>${post.title}</h2>
                <p>${post.content}</p>
            </div>
        `;
    });
});
