export const name="cloud-light";
export const id="dl_e5806d8f63874e2c9c43";
export const url=new URL("../icons/files-storage/cloud/cloud/cloud-light.svg?v=4a44a5e3f4c6debaec895e91e53366aadf23143b15d1d3913f954f085c98ef67",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
