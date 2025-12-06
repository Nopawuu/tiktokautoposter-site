function startUpload() {
    let session = document.getElementById("session").value;
    let video = document.getElementById("video").value;
    let status = document.getElementById("status");

    if(session === "" || video === ""){
        status.innerText = "❗ Please fill both fields.";
        return;
    }

    status.innerText = "Uploading to TikTok... (simulation)";
    
    setTimeout(()=>{
        status.innerText = "✔ Upload Success. (UI only preview, backend next)";
    },2000)
}
