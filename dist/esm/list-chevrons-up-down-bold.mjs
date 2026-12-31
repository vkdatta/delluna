export const name="list-chevrons-up-down-bold";
export const id="dl_c641cc5efda54ff18fa4";
export const url=new URL("../icons/delluna-arrows-chevrons/list-chevrons-up-down/list-chevrons-up-down-bold.svg?v=f53e449bb8ed717803b83ea81270957fd6d4b2f8675616bc041d3b4c77cd5668",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
