export const name="mic-external-on-fill";
export const id="dl_088ee54328d80bfbeb2b";
export const url=new URL("../icons/media/audio-devices-volume/mic-external-on/mic-external-on-fill.svg?v=47d77df7de79cc64f2eb6b1f0c857ca277a3dc734cf60541278add73a2117973",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
