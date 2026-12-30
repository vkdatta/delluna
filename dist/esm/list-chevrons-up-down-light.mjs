export const name="list-chevrons-up-down-light";
export const id="dl_5373dfe9998949e0ba97";
export const url=new URL("../icons/delluna-chevrons-6-weights/list-chevrons-up-down/list-chevrons-up-down-light.svg?v=6ef61d65bf224100f1fcd504c94140ce71a4687f42c51b6b5ffde2a840663c9a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
