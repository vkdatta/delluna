export const name="compost-fill";
export const id="dl_1a5e52de9092052aecd0";
export const url=new URL("../icons/nature/plants-trees/compost/compost-fill.svg?v=7bb726e66c8500d55a789b5742e7e361ddab75734e093f811512660d6c173c3a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
