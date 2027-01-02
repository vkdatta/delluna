export const name="forward-media-fill";
export const id="dl_4128f5bc5ce0ea2c4d5c";
export const url=new URL("../icons/media/playback-controls/forward-media/forward-media-fill.svg?v=cd1eb32c10f1e7c65c7737a48aeccffbe88bf2ea2c9e9d9dfd4f35d78a50cf5f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
