export const name="tree-deciduous";
export const id="dl_7aa48a8efcae4143ac29";
export const url=new URL("../icons/nature/plants-trees/tree-deciduous/tree-deciduous.svg?v=b3fe20fc57fdf8c232f1d7a395d91e19a94bad76ef2b83dd26bc4079a215e22f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
