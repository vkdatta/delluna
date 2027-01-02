export const name="nest-found-savings";
export const id="dl_f714780787f8e3187615";
export const url=new URL("../icons/smart-home/nest-devices/nest-found-savings/nest-found-savings.svg?v=26a463646e2828e229d26fe64cffe7e95078f3b2c8f8891e6945215a3d6dc05d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
