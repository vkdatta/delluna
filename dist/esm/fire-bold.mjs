export const name="fire-bold";
export const id="dl_e25fab08435a4e1d95b2";
export const url=new URL("../icons/nature/space-landscape-fire/fire/fire-bold.svg?v=3699bdfe4788a1da61e7523c2c738fcee5608279e00bd956022c412da6aed2a0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
