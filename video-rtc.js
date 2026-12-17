// Media goes directly peer-to-peer; Supabase only exchanges SDP.
export const rtcOptions={iceServers:[{urls:'stun:stun.l.google.com:19302'}]};
export function waitICE(pc,ms=10000){if(pc.iceGatheringState==='complete')return Promise.resolve();return new Promise(resolve=>{let t;const done=()=>{clearTimeout(t);pc.removeEventListener('icegatheringstatechange',check);resolve()};const check=()=>{if(pc.iceGatheringState==='complete'||pc.signalingState==='closed')done()};pc.addEventListener('icegatheringstatechange',check);t=setTimeout(done,ms);check()})}
export async function localSDP(pc,description){await pc.setLocalDescription(description);await waitICE(pc);if(pc.signalingState==='closed'||!pc.localDescription?.sdp)throw Error('Vínculo cerrado');return pc.localDescription.sdp}
