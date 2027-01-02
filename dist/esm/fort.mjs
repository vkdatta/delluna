export const name="fort";
export const id="dl_87a69b17db5ec5a2764f";
export const url=new URL("../icons/maps-places/buildings/fort/fort.svg?v=7f7af628a1e833799f9e4720b8794229ca16ff58fb9862bb0711df1ce65605f0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
