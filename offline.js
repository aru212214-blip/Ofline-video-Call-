
// OFFLINE VIDEO CALL MODULE

window.OfflineCall = {

  active: false,

  start: function () {
    this.active = true;

    if (navigator.onLine) {
      console.log("Network available");
    } else {
      console.log("Offline mode");
    }

    alert(
      "Offline calling mode selected!\n" +
      "Both phones must connect to the same Wi-Fi or Hotspot."
    );
  },

  stop: function () {
    this.active = false;
    console.log("Offline mode stopped");
  },

  checkNetwork: function () {
    return navigator.onLine;
  },

  instructions: function () {
    return [
      "1. Connect both phones to the same Wi-Fi or Hotspot.",
      "2. Start the camera on both phones.",
      "3. First phone creates an Offer.",
      "4. Share the Offer with the second phone.",
      "5. Second phone creates an Answer.",
      "6. Send the Answer back to the first phone.",
      "7. First phone applies the Answer."
    ];
  }

};

window.addEventListener("online", function () {
  console.log("Network available");
});

window.addEventListener("offline", function () {
  console.log("Network disconnected");
});

