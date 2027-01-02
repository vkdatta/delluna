export const name="flare-fill";
export const id="dl_ee3261751b0ccc2ce850";
export const url=new URL("../icons/media/image-editing/flare/flare-fill.svg?v=9a44a831343b0d5f001dba84d707e3dc7ae0c88c06a1d631e7302c7abd846c86",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
