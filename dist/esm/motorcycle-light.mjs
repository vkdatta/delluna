export const name="motorcycle-light";
export const id="dl_a0becece94b047229e35";
export const url=new URL("../icons/transport/cars-road/motorcycle/motorcycle-light.svg?v=b449c7354000f39ce695a9f5a59d8b3ac4e5b955dfb6f10dcb78b3bfc25607ed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
