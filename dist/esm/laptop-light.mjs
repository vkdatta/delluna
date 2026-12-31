export const name="laptop-light";
export const id="dl_6ff22c8ca106403b9b8a";
export const url=new URL("../icons/devices/computers/laptop/laptop-light.svg?v=e8f6e99d0d0c2e203d3733c7eb3574363245bff125254596ad8c7e60524099b7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
