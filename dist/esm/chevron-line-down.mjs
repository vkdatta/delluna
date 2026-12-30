export const name="chevron-line-down";
export const id="dl_039a4721f60347db9e2b";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-line-down/chevron-line-down.svg?v=d987d0f6cca1ceb915d0d568f6303f5e0fd86251093c1fac5fdcaeb27259c949",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
