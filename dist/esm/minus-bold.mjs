export const name="minus-bold";
export const id="dl_122f38e5168f4b2482be";
export const url=new URL("../icons/math/operators/minus/minus-bold.svg?v=f9be4875a49d6bc9931891127335a396beacb420c7076e068abd9e1505348396",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
