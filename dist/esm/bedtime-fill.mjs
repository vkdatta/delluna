export const name="bedtime-fill";
export const id="dl_c6718e7fddbff59fee82";
export const url=new URL("../icons/nature/weather/bedtime/bedtime-fill.svg?v=937af91d2902924b7c34e6c36f68b785e4e954bca5dc8bce506bdc57457d0a2d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
