export const name="earbud-right";
export const id="dl_e0fd9df7fac86b160839";
export const url=new URL("../icons/media/audio-devices-volume/earbud-right/earbud-right.svg?v=9b5b30b1a212dce99234ff809be1f1a2f6fa88ba6d063141e1a3e9de54697828",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
