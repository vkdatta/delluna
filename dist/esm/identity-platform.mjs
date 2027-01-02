export const name="identity-platform";
export const id="dl_f42c55c2a94450ec2d45";
export const url=new URL("../icons/development/code/identity-platform/identity-platform.svg?v=14c91ec138361faab8cf3859534d19106ea2b2759432b38ec458f17af55a8aae",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
