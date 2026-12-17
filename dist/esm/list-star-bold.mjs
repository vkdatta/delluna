export const name="list-star-bold";
export const id="dl_2ea7853c2a0a4069ac9c";
export const url=new URL("../icons/text-editing/lists/list-star/list-star-bold.svg?v=b603eeb28d42a58838742c9beecdb0e68635d758f888ef3654597714722056d9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
