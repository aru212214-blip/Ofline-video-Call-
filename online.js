
// ONLINE VIDEO CALL MODULE

window.OnlineCall = {

  active: false,

  async start() {
    try {
      if (!navigator.onLine) {
        alert("Internet connection required!");
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
      });

      const video = document.getElementById("localVideo");
      video.srcObject = stream;

      this.active = true;

      alert("Online camera started successfully!");

    } catch (error) {
      alert("Error: " + error.message);
    }
  },

  stop() {
    const video = document.getElementById("localVideo");

    if (video.srcObject) {
      video.srcObject.getTracks().forEach(track => track.stop());
      video.srcObject = null;
    }

    this.active = false;
  },

  checkInternet() {
    return navigator.onLine;
  }

};

window.addEventListener("online", () => {
  console.log("Internet connected");
});

window.addEventListener("offline", () => {
  console.log("Internet disconnected");
});

