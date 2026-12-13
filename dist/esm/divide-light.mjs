export const name="divide-light";
export const id="dl_1d97d5de21a540afbd89";
export const url=new URL("../icons/math/operators/divide/divide-light.svg?v=09bf06c1655c5cdf75ac7792fcf7e4e54c3605a646c32f648650e9e5197c108d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
