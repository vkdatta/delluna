export const name="wb-sunny-fill";
export const id="dl_d1c4fdd6eff23e17608b";
export const url=new URL("../icons/media/image-editing/wb-sunny/wb-sunny-fill.svg?v=e875a38fce5e3b7b4cd592df08f4262396601ca09f152483747192652579faf2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
