export const name="brackets-round-duotone";
export const id="dl_fbf22018688648318ca5";
export const url=new URL("../icons/text-editing/formatting/brackets-round/brackets-round-duotone.svg?v=ba14b7924c836f0dfaae93bc74916076e3a58173f95c4481fb3f7c2f1b8ca61d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
