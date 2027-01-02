export const name="hammer-duotone";
export const id="dl_c45c2ba3eecb402f9da3";
export const url=new URL("../icons/tools-energy/hand-tools/hammer/hammer-duotone.svg?v=810a65ab7d44732714b3eced6fb39f6e3391a061ef8abe5d9325376b33acc8d4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
