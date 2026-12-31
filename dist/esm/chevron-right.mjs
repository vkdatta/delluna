export const name="chevron-right";
export const id="dl_70cd1c7ec4b0b46102f8";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-right/chevron-right.svg?v=b667ffa4caefc869e9b1e4542d2b5483e452686c65d9984a6f8419483c485b8e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
