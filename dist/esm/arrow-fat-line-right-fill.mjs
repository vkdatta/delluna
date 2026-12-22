export const name="arrow-fat-line-right-fill";
export const id="dl_423e98cfb51f4192a0a2";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-line-right/arrow-fat-line-right-fill.svg?v=68fbd55b85470b1e100a7615bcfec26286ab09bcad78ec4739d92d6c120bd5fd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
