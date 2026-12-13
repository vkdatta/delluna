export const name="arrow-square-left-light";
export const id="dl_0d31a59f402f4ea89136";
export const url=new URL("../icons/arrows/in-circle-square/arrow-square-left/arrow-square-left-light.svg?v=7de59ad78acab345173e441c390f5240573b9868db21868f3a0b74f79c3aa868",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
