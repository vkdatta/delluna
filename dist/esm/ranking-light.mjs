export const name="ranking-light";
export const id="dl_2ce87638c3ef47329bc5";
export const url=new URL("../icons/data-charts/charts/ranking/ranking-light.svg?v=2fbf7d96f92e40e3fd68e54ca8c2d0837a807cb57d53f2d42cdb44ceaebedad0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
