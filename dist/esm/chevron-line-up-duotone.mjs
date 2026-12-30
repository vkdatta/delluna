export const name="chevron-line-up-duotone";
export const id="dl_f2684f8b8c494c2db7a7";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-line-up/chevron-line-up-duotone.svg?v=ea24c557e40449ea57e1dfc514d23e72d630f5fc456e2edc72755194f5d43a3b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
