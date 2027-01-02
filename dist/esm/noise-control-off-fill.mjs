export const name="noise-control-off-fill";
export const id="dl_cc0d0a7a56e852369810";
export const url=new URL("../icons/media/audio-devices-volume/noise-control-off/noise-control-off-fill.svg?v=04628c835766ccef7d71469e7d9a54c2f0b7096115866e968948359315fe1c22",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
