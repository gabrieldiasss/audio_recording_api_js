var audioRecorder = {
  audioBlobs: [],
  mediaRecorder: null,
  streamBeingCaptured: null,

  start: function () {
    //Feature Detection
    if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) {
      return Promise.reject(
        new Error(
          "mediaDevices API or getUserMedia method is not supported in this browser."
        )
      );
    } else {
      return navigator.mediaDevices
        .getUserMedia({ audio: true })
        .then((stream) => {
          console.log("O que vem nesse stream?", stream);
          audioRecorder.streamBeingCaptured = stream;

          audioRecorder.mediaRecorder = new MediaRecorder(stream);
          audioRecorder.audioBlobs = [];

          audioRecorder.mediaRecorder.addEventListener(
            "dataavailable",
            (event) => {
              audioRecorder.audioBlobs.push(event.data);
            }
          );

          audioRecorder.mediaRecorder.start();
        });
    }
  },

  stop: function () {
    return new Promise((resolve) => {
      audioRecorder.mediaRecorder.addEventListener("stop", () => {
        let audioBlob = new Blob(audioRecorder.audioBlobs, {
          type: "audio/wav",
        });

        resolve(audioBlob);
      });

      audioRecorder.mediaRecorder.stop();

      audioRecorder.stopStream();

      audioRecorder.resetRecordingProperties();
    });
  },
  cancel: function () {
    // Future
  },
  stopStream: function () {
    audioRecorder.streamBeingCaptured
      .getTracks()
      .forEach((track) => track.stop());
  },
  resetRecordingProperties: function () {
    audioRecorder.mediaRecorder = null;
    audioRecorder.streamBeingCaptured = null;
  },
};
