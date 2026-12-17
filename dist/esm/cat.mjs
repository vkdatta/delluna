export const name="cat";
export const id="dl_257fba1e0a0d4411b5fa";
export const url=new URL("../icons/nature/animals-insects/cat/cat.svg?v=6e1073b24860e833a91e04e9e27d24441f8e897042835e837dd387de630d343d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
