export const name="theater-comedy";
export const id="dl_c8b09e42858bef93a732";
export const url=new URL("../icons/leisure/entertainment-celebration/theater-comedy/theater-comedy.svg?v=2766671d1876e3741cf24ef6e1c45d60a4f60e91a3efb7447a8e9961add149fe",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
