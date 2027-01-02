export const name="data-array-fill";
export const id="dl_ee23293dfc4785723446";
export const url=new URL("../icons/development/code/data-array/data-array-fill.svg?v=c626e7dbab4ca375f400abe6ce7311400230ed73ed741a0fdbac3605f159e831",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
