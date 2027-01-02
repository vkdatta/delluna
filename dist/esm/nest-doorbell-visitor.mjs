export const name="nest-doorbell-visitor";
export const id="dl_a73849152d0156f715ce";
export const url=new URL("../icons/smart-home/nest-devices/nest-doorbell-visitor/nest-doorbell-visitor.svg?v=b4254f40cd775248ff55f4cc6e7c0450f8f5c03290ac8cad486772f343b98d43",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
