import { useState } from "react";
import {useRecorder} from "../hooks/useRecorder";

function Recorder () {
  const [mediaRecorder, audioURL, startRecording] = useRecorder();

  function stopRecording () {
    debugger;
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      mediaRecorder.stop();
      console.log('Stopping recording...');
      mediaRecorder.stream.getTracks().forEach((track) => track.stop());
      // setIsRecording(false);
    }
  };

  return (
    <div className="App">
      <button onClick={startRecording}>Start</button>
      <button onClick={stopRecording}>Stop</button>
      <audio controls src={audioURL}></audio>
      <p>your clip name</p>
      <button>Delete</button>
    </div>
  );
}

export default Recorder;
