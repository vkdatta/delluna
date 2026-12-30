export const name="chevrons-up";
export const id="dl_a72cf5ac64d044ed9865";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-up/chevrons-up.svg?v=7cfe13b3f1a4083a898d0a5437620473818ce6709412f395ea8cdb1e39bea683",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
