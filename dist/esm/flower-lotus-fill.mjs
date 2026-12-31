export const name="flower-lotus-fill";
export const id="dl_f2cb797fc6b340958f0b";
export const url=new URL("../icons/nature/plants-trees/flower-lotus/flower-lotus-fill.svg?v=8396d4b7d096d6133b04f85b36fba28e68e03670e12648deda431f0a27e13e7b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
