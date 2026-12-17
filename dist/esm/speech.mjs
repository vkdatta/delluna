export const name="speech";
export const id="dl_51afc2728d3a482088c1";
export const url=new URL("../icons/media/audio-devices-volume/speech/speech.svg?v=f125478514a72cbcf35f55b1b666ef290ef4af3c7660431dff507f5ac8f8540c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
