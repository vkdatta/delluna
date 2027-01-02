export const name="vignette-2";
export const id="dl_9e7ed21600c4a61aa324";
export const url=new URL("../icons/media/image-editing/vignette-2/vignette-2.svg?v=4b3a03acbca6e9f6c17c010809dbd89752e70a64929a4b3a1f97dd0ee9fb3f8c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
