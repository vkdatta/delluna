export const name="widgets-fill";
export const id="dl_9872a6fa7790b7608238";
export const url=new URL("../icons/mobile/apps/widgets/widgets-fill.svg?v=961872ed4a431bf1d1da976148fc8bd366cb3a589200be878c8db43bd2f1553d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
