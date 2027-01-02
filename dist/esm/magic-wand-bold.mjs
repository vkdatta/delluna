export const name="magic-wand-bold";
export const id="dl_c4fa2fec5395491588b6";
export const url=new URL("../icons/leisure/entertainment-celebration/magic-wand/magic-wand-bold.svg?v=b7c7bf989e246c350fe29b58545215d4f37468e98d61edabcc231f43e6f9fd1b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
