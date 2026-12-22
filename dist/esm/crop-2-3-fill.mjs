export const name="crop-2-3-fill";
export const id="dl_1e0a84755fc58c9b45c1";
export const url=new URL("../icons/media/image-editing/crop-2-3/crop-2-3-fill.svg?v=55c7e7f34a3169b83308b4b4f59450e13aea82d9c466bf519881aaf90e02fd13",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
