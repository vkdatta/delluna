export const name="smart-outlet-fill";
export const id="dl_710617d30019d3999cbf";
export const url=new URL("../icons/smart-home/sensors-detectors/smart-outlet/smart-outlet-fill.svg?v=6824a318bf599c2760dd937fce68e22933774dcc16f645eaa9baacff70b6a0a6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
