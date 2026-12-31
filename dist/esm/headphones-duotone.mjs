export const name="headphones-duotone";
export const id="dl_ab8927e2f18c40da9e03";
export const url=new URL("../icons/media/audio-devices-volume/headphones/headphones-duotone.svg?v=dd5428c82dcb5560e9558777c3a5b0b6abe9c48dcc2bbb1061669e6c8dc635d8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
