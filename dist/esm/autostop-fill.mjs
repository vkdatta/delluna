export const name="autostop-fill";
export const id="dl_759678f379398bd46880";
export const url=new URL("../icons/media/playback-controls/autostop/autostop-fill.svg?v=86470a0625e80d9f4c7b9a76f205efc3651f1885c9fee1e22ffa60bebd1c7fb5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
