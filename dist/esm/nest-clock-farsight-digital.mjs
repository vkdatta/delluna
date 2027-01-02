export const name="nest-clock-farsight-digital";
export const id="dl_8b3bd85433bb113c851e";
export const url=new URL("../icons/smart-home/nest-devices/nest-clock-farsight-digital/nest-clock-farsight-digital.svg?v=4518365cdb87675ef9a42aa23da9f57059712372acc567a6c8b618867ddb8652",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
