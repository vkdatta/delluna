export const name="network-intel-node";
export const id="dl_ac4f3e766bc32f55c989";
export const url=new URL("../icons/development/code/network-intel-node/network-intel-node.svg?v=c29bbd8ab2816b7fabc6a911c61502a2974e14607ed408e658e9efa34a7113e3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
