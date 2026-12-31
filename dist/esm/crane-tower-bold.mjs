export const name="crane-tower-bold";
export const id="dl_6b93d90521a84ad2a6fb";
export const url=new URL("../icons/transport/cars-road/crane-tower/crane-tower-bold.svg?v=b74e46a337d65e4002068cfb46e325d2400e468b1fc9041ce24aa9008ae8bc6b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
