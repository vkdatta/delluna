export const name="nest-doorbell-visitor";
export const id="dl_a73849152d0156f715ce";
export const url=new URL("../icons/smart-home/nest-devices/nest-doorbell-visitor/nest-doorbell-visitor.svg?v=d27081df6dc43723747b7e6dc16852c2af039597d53ac07498c5c84e7bc97551",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
