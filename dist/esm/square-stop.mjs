export const name="square-stop";
export const id="dl_492f6cdda30d475aa15a";
export const url=new URL("../icons/media/playback-controls/square-stop/square-stop.svg?v=652691c42bd4ebc8c15ef0d3654f1c049867a3655ce24da5379d26d1d1e1ad57",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
