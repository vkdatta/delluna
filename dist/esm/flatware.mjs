export const name="flatware";
export const id="dl_7abfa6b505f7a3df5a03";
export const url=new URL("../icons/food-drink/food/flatware/flatware.svg?v=d8a254ec1e2e9f2fc55b2e4be0ca88a0045092771f682590fc83ba5654ac97d4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
