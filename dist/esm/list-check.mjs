export const name="list-check";
export const id="dl_1e284780057f4cf5a3fd";
export const url=new URL("../icons/text-editing/lists/list-check/list-check.svg?v=2077d3433119c6510e6e716f9ac4d637005e7a059d6d292236958eca82d9854c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
