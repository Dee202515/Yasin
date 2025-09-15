document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const validUsername = "Yasin";    // Hardcoded username
    const validPassword = "Yasin@2025"; // Hardcoded password

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorMsg = document.getElementById('errorMsg');

    if(username === validUsername && password === validPassword) {
        // Login successful, display video page
        showVideoPage(username);
    } else {
        errorMsg.textContent = "Invalid username or password!";
    }
});

// Function to display video page
function showVideoPage(username) {
    // Replace body content with video container
    document.body.innerHTML = `
    <div class="video-container">
        <h2>Happy Birthday ${username}nnn</h2>
        <video id="myVideo" width="320" height="240" controls>
            <source src="DY.mp4" type="video/mp4">
            // Your browser does not support the video tag.
        </video>
        <br/><br/>
        <button id="downloadBtn">Download Video</button>
    </div>
    `;

    document.getElementById('downloadBtn').addEventListener('click', function() {
        const a = document.createElement('a');
        a.href = 'DY.mp4';      // Path to your video file
        a.download = 'DY.mp4';  // File name for download
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    });
}
