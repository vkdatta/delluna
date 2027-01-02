export const name="nature-people";
export const id="dl_c237895d780101e59b9e";
export const url=new URL("../icons/nature/plants-trees/nature-people/nature-people.svg?v=68c532768ec8487c184e81d3d3b0c6c3bf7d7cf58512fae9c9ffda6479e26855",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
