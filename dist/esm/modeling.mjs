export const name="modeling";
export const id="dl_a13058bfa87fac948303";
export const url=new URL("../icons/misc/other/modeling/modeling.svg?v=3eaea1747c45d96ebf21d122513a8415055c206b72f3f978a03260151f4f59d8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
