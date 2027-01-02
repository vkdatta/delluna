export const name="forward-fill";
export const id="dl_0663e3b4f4d04c567906";
export const url=new URL("../icons/media/playback-controls/forward/forward-fill.svg?v=6effc46addbb92447d807babbfba81091ef156ad29f96dd19d67dca92cb79257",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
