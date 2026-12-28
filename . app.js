
let pc = null;
let localStream = null;

const localVideo = document.getElementById("localVideo");
const remoteVideo = document.getElementById("remoteVideo");
const statusText = document.getElementById("status");

function status(message) {
  statusText.textContent = message;
}

async function startCamera() {
  try {
    if (!localStream) {
      localStream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
      });

      localVideo.srcObject = localStream;
    }

    status("Camera and microphone ready");
  } catch (error) {
    status("Camera error: " + error.message);
  }
}

async function makeConnection() {
  if (!localStream) await startCamera();

  if (!localStream) {
    throw new Error("Camera not available");
  }

  if (!pc) {
    pc = new RTCPeerConnection({
      iceServers: [
        { urls: "stun:stun.l.google.com:19302" }
      ]
    });

    localStream.getTracks().forEach(track => {
      pc.addTrack(track, localStream);
    });

    pc.ontrack = event => {
      remoteVideo.srcObject = event.streams[0];
      status("Video call connected");
    };

    pc.onconnectionstatechange = () => {
      status("Connection: " + pc.connectionState);
    };
  }
}

function waitForICE() {
  return new Promise(resolve => {
    if (pc.iceGatheringState === "complete") {
      resolve();
      return;
    }

    const timeout = setTimeout(resolve, 12000);

    pc.addEventListener("icegatheringstatechange", () => {
      if (pc.iceGatheringState === "complete") {
        clearTimeout(timeout);
        resolve();
      }
    });
  });
}

async function createOffer() {
  try {
    await makeConnection();

    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);

    status("Preparing offer...");

    await waitForICE();

    document.getElementById("localCode").value =
      JSON.stringify(pc.localDescription);

    status("Offer ready. Share your code.");
  } catch (error) {
    status(error.message);
  }
}

async function createAnswer() {
  try {
    const offer = JSON.parse(
      document.getElementById("remoteCode").value
    );

    await makeConnection();
    await pc.setRemoteDescription(offer);

    const answer = await pc.createAnswer();
    await pc.setLocalDescription(answer);

    await waitForICE();

    document.getElementById("localCode").value =
      JSON.stringify(pc.localDescription);

    status("Answer ready. Send it to caller.");
  } catch (error) {
    status("Error: " + error.message);
  }
}

async function applyAnswer() {
  try {
    if (!pc) throw new Error("Create offer first");

    const answer = JSON.parse(
      document.getElementById("remoteCode").value
    );

    await pc.setRemoteDescription(answer);

    status("Connecting...");
  } catch (error) {
    status(error.message);
  }
}

async function copyCode() {
  const value = document.getElementById("localCode").value;

  if (!value) {
    status("Generate code first");
    return;
  }

  try {
    await navigator.clipboard.writeText(value);
    status("Code copied!");
  } catch {
    status("Please copy manually");
  }
}

function hangup() {
  if (pc) {
    pc.close();
    pc = null;
  }

  if (localStream) {
    localStream.getTracks().forEach(track => track.stop());
    localStream = null;
  }

  localVideo.srcObject = null;
  remoteVideo.srcObject = null;

  document.getElementById("localCode").value = "";
  document.getElementById("remoteCode").value = "";

  status("Call ended");
}

