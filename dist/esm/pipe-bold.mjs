export const name="pipe-bold";
export const id="dl_f7aa31113e58472d8ca4";
export const url=new URL("../icons/tools-energy/hand-tools/pipe/pipe-bold.svg?v=59e3c6aea1b209f6f5ac5ac85d624c4fc06e4fc380c4e7be370855bf38bf188e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
