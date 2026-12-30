export const name="chevrons-down-up-light";
export const id="dl_35e8f893525c46ef9c15";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-down-up/chevrons-down-up-light.svg?v=19ea5982dc7b5cafa245db2816f2331820bb95bbf5cf18afd1b9322555ff6bcb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
