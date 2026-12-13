export const name="layers-arrow-up";
export const id="dl_eabb09c6e42240c2a4bb";
export const url=new URL("../icons/ui/layout-panels/layers-arrow-up/layers-arrow-up.svg?v=a02b2ecf08c39e63ca1f9263fdf7417c215f7df11bcb1b585d72ae6abbef5feb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
