export const name="repeat-one-on-fill";
export const id="dl_50da45bc482d07521f94";
export const url=new URL("../icons/media/playback-controls/repeat-one-on/repeat-one-on-fill.svg?v=8efea939a15e6b56e1f92496f78528eb786dd7b176d161368eabf1b6182781ab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
