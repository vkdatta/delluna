export const name="polyline-fill";
export const id="dl_6d64e4dbbff9c6e35314";
export const url=new URL("../icons/shapes/geometry-vector/polyline/polyline-fill.svg?v=146a5178a02d76b5203e80dc32934f49a04aa4da5c951d6bd64ef4854917ab15",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
