// All recording data stays in memory in the current browser tab.
// Only local Arabic speech synthesis is allowed. No generated Quran recitation.
let speechToken=0, recorder=null, stream=null, timer=null, audioUrl=null, generation=0;
export function stopPracticeAudio(){
 speechToken++; generation++;
 window.speechSynthesis?.cancel();
 clearTimeout(timer);
 if(recorder?.state==='recording')recorder.stop();
 stream?.getTracks().forEach(track=>track.stop());
 recorder=null;stream=null;
 if(audioUrl){URL.revokeObjectURL(audioUrl);audioUrl=null}
 document.querySelectorAll('audio.practice-recording').forEach(a=>{a.pause();a.removeAttribute('src');a.hidden=true});
}
export function listen(phrase,rate,status){
 if(!phrase||phrase.human)return;
 const synth=window.speechSynthesis;
 if(!synth||!window.SpeechSynthesisUtterance){status.textContent='Speech playback is not supported here. Learn with a teacher using the source below.';return}
 const voice=synth.getVoices().find(v=>v.localService && /^ar(?:[-_]|$)/i.test(v.lang));
 if(!voice){status.textContent='No on-device Arabic voice is available. Enable an Arabic voice in your device settings, or learn with a teacher using the source below.';return}
 if(recorder?.state==='recording'){status.textContent='Stop your recording before listening.';return}
 synth.cancel(); const token=++speechToken;
 const speech=new SpeechSynthesisUtterance(phrase.ar);speech.voice=voice;speech.lang=voice.lang;speech.rate=rate;
 speech.onstart=()=>{if(token===speechToken)status.textContent='Playing an on-device Arabic voice. Listen, then repeat.'};
 speech.onend=()=>{if(token===speechToken)status.textContent='Your turn: repeat the phrase aloud.'};
 speech.onerror=()=>{if(token===speechToken)status.textContent='Playback unavailable. Try again or ask a teacher.'};
 status.textContent='Starting Arabic voice…';synth.speak(speech);
}
export async function recordSelf(button,status,audio){
 if(recorder?.state==='recording'){
  recorder.stop();stream?.getTracks().forEach(track=>track.stop());clearTimeout(timer);return
 }
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){status.textContent='Recording is not supported by this browser. You can still repeat aloud.';return}
 button.disabled=true;status.textContent='Waiting for microphone permission…';
 const current=++generation;
 let newStream;
 try{
  newStream=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
  if(current!==generation||!button.isConnected){newStream.getTracks().forEach(t=>t.stop());return}
  window.speechSynthesis?.cancel();speechToken++;
  audio.pause();audio.hidden=true;if(audioUrl){URL.revokeObjectURL(audioUrl);audioUrl=null}
  stream=newStream;
  const chunks=[];const localRecorder=new MediaRecorder(stream);recorder=localRecorder;
  localRecorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
  localRecorder.onstop=()=>{
   newStream.getTracks().forEach(t=>t.stop());clearTimeout(timer);
   if(current!==generation||!button.isConnected)return;
   recorder=null;stream=null;button.textContent='Record again';button.disabled=false;
   if(!chunks.length){status.textContent='No audio was captured. Try again.';return}
   audioUrl=URL.createObjectURL(new Blob(chunks,{type:localRecorder.mimeType||chunks[0].type}));audio.src=audioUrl;audio.hidden=false;status.textContent='Play your recording back. It stays in this tab and disappears when you leave.';
  };
  localRecorder.onerror=()=>{newStream.getTracks().forEach(t=>t.stop());clearTimeout(timer);recorder=null;stream=null;if(button.isConnected){button.disabled=false;button.textContent='Try recording again';status.textContent='Recording failed.'}};
  localRecorder.start();button.disabled=false;button.textContent='Stop recording';status.textContent='Recording… speak now. Stops automatically after 30 seconds.';
  timer=setTimeout(()=>{if(localRecorder.state==='recording'){localRecorder.stop();newStream.getTracks().forEach(t=>t.stop())}},30000);
 }catch(e){newStream?.getTracks().forEach(t=>t.stop());if(current===generation&&button.isConnected){status.textContent='Microphone unavailable or permission denied. You can still repeat aloud.';button.disabled=false}}
}
window.addEventListener('pagehide',stopPracticeAudio);
