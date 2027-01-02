export const name="text-snippet";
export const id="dl_3c02504e20d54d55a4ec";
export const url=new URL("../icons/text-editing/headings-fonts/text-snippet/text-snippet.svg?v=2245b9bd2577d07d98817f02ee6696eb55f9d7373033bf8932cd2479c87d5422",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
