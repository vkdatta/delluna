export const name="skip_next";
export const id="dl_dde9bfdc0c7097c8c850";
export const url=new URL("../icons/media/playback-controls/skip_next/skip_next.svg?v=f2a130ad478f6266527cbf7e373c15e9e750be88b3a8f86edbe1e8c74e555d14",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
