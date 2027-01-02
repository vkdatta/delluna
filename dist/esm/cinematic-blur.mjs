export const name="cinematic-blur";
export const id="dl_345d0ecd4f7a28a1f8ac";
export const url=new URL("../icons/media/image-editing/cinematic-blur/cinematic-blur.svg?v=9fc3056be0258a387f58659f9a74957fe4aea512da59b9599248ab1b2b9e0f17",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
