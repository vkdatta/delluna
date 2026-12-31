export const name="stop-screen-share";
export const id="dl_ca74d48e3c5dbbc530a6";
export const url=new URL("../icons/media/playback-controls/stop-screen-share/stop-screen-share.svg?v=68ba6b0cf236cc4a81c36716950ee7af75260d5959b60ebef2a089e432ab6b7b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
