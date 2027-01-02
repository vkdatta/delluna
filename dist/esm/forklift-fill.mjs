export const name="forklift-fill";
export const id="dl_c0c0c4373616b85c8dd8";
export const url=new URL("../icons/transport/cars-road/forklift/forklift-fill.svg?v=e28ec520199bd52d8586fa42290de502e4a6b98f7b079d0b323ccfe4fb3652ba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
