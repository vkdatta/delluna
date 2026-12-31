export const name="circle-dashed-bold";
export const id="dl_2fe1518987e743668c91";
export const url=new URL("../icons/shapes/basic-shapes/circle-dashed/circle-dashed-bold.svg?v=94c58d89b3ba8c498cc76314a6aca70863b4ff09e061119d635fbb835fbe149a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
