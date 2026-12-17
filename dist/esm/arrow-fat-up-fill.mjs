export const name="arrow-fat-up-fill";
export const id="dl_50734ecdd5d44808bf43";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-up/arrow-fat-up-fill.svg?v=4f486616c136ed5819df3123843c21affe08a9e438f8a296fdcc3e81da8b4eaa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
