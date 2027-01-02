export const name="podium-fill";
export const id="dl_2fbd7b210c32b255094b";
export const url=new URL("../icons/education-work/school-learning/podium/podium-fill.svg?v=bdbabecb4d1d97ab174e5a43dd8d9e969b58b71ac7acb632071a1186e127ff29",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
