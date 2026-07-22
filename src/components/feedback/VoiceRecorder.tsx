"use client";

import {
  useState,
  useRef,
} from "react";

interface Props {
  onRecorded: (
    file: File
  ) => void;
}

export default function VoiceRecorder({
  onRecorded,
}: Props) {
  const recorderRef =
    useRef<any>(null);

  const chunksRef =
    useRef<Blob[]>([]);

  const [recording, setRecording] =
    useState(false);

  async function startRecording() {
    const stream =
      await navigator.mediaDevices.getUserMedia(
        {
          audio: true,
        }
      );

    const recorder =
      new MediaRecorder(
        stream
      );

    recorderRef.current =
      recorder;

    recorder.ondataavailable =
      (event) => {
        chunksRef.current.push(
          event.data
        );
      };

    recorder.onstop = () => {
      const blob =
        new Blob(
          chunksRef.current,
          {
            type:
              "audio/webm",
          }
        );

      const file =
        new File(
          [blob],
          "voice.webm",
          {
            type:
              "audio/webm",
          }
        );

      onRecorded(file);

      chunksRef.current =
        [];
    };

    recorder.start();

    setRecording(true);
  }

  function stopRecording() {
    recorderRef.current.stop();

    setRecording(false);
  }

  return (
    <div>

      {!recording ? (
        <button
          onClick={
            startRecording
          }
          className="w-full border p-3 rounded-xl"
        >
          🎤 Start Recording
        </button>
      ) : (
        <button
          onClick={
            stopRecording
          }
          className="w-full bg-red-500 text-white p-3 rounded-xl"
        >
          Stop Recording
        </button>
      )}

    </div>
  );
}