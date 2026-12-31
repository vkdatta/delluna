export const name="crane-thin";
export const id="dl_7e8ef343ed5d4c139389";
export const url=new URL("../icons/transport/cars-road/crane/crane-thin.svg?v=32583cc699372d9787e87c0435d29eab677098439cced855d136de8f002ec23e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
