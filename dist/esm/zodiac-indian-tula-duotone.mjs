export const name="zodiac-indian-tula-duotone";
export const id="dl_7485e8427ba9467e9a0f";
export const url=new URL("../icons/icons/zodiac-indian-tula/zodiac-indian-tula-duotone.svg?v=3ba33c075d692daecfd84f7c0ea0193e19026c56b5a99672f4c8f1c799cd6659",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
