import {useState} from "react";

export function useRecorder () {
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [audioURL, setAudioURL] = useState("");

  async function record () {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      console.log("getUserMedia supported.");
      try {
        const stream = await navigator.mediaDevices.getUserMedia({audio: true});
        const recorder = new MediaRecorder(stream);

        let chunks = [];

        recorder.ondataavailable = (e) => {
          console.log('ondataavailable ', e.data);
          chunks.push(e.data);
        };
        recorder.onstop = () => {
          const blob = new Blob(chunks, {type: "audio/webm"});
          // setAudioBlob(blob);
          const url = URL.createObjectURL(blob);
          setAudioURL(url);
          // setIsRecording(false);
        };

        recorder.start();
        setMediaRecorder(recorder);
        console.log(recorder.state);
      } catch (err) {
        console.error(`The following getUserMedia error occurred: ${err}`);
      }
      ;
    } else {
      console.log("getUserMedia not supported on your browser!");
    }
  }
  return [mediaRecorder, audioURL, record];
}
