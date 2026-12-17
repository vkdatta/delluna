export const name="pause";
export const id="dl_ffc28bfc15ae41bb8139";
export const url=new URL("../icons/media/playback-controls/pause/pause.svg?v=24325d01bf5c4155e6b7e5a7917250578bd232589c8badd0573600b4d51d1c2c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
