export const name="home-repair-service";
export const id="dl_c4394d0957edbeb5ee63";
export const url=new URL("../icons/tools-energy/hand-tools/home-repair-service/home-repair-service.svg?v=b5c3f9faf0dcb0912c285b041337284329c57bcdc885df02f1eb45e2d5fb4b5e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
