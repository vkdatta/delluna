export const name="list-chevrons-down-up-light";
export const id="dl_e99f5f063d5d46d59887";
export const url=new URL("../icons/delluna-chevrons-6-weights/list-chevrons-down-up/list-chevrons-down-up-light.svg?v=2804d86af1f3623dd9a3f6f42d5bbcd9f9bc3ac232465ddd0610dedf27a60f68",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
