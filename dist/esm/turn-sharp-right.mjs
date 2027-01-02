export const name="turn-sharp-right";
export const id="dl_9cdf4e23f63c56a01300";
export const url=new URL("../icons/arrows/turns-curves/turn-sharp-right/turn-sharp-right.svg?v=e1df12adba3eca47aaffb728654a691954c8de4d9a8a019e6cdd6855c1f51616",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
