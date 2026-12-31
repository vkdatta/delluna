export const name="egg-fill";
export const id="dl_388b06aeaaa941f49610";
export const url=new URL("../icons/food-drink/food/egg/egg-fill.svg?v=3dde8d981892c4123d95d3c64ef4c1d02820e1354900aff7fc4c24a02fae6120",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
