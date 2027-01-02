export const name="border-top-fill";
export const id="dl_cedceb37bd485c3527b6";
export const url=new URL("../icons/text-editing/tables/border-top/border-top-fill.svg?v=e6311dfc61f118edc09bd17db092fb193f5b533345b07688fd6fa378794aa8f1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
