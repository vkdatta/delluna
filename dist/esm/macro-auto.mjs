export const name="macro-auto";
export const id="dl_ea3e7bd46f66b86491d5";
export const url=new URL("../icons/media/image-editing/macro-auto/macro-auto.svg?v=aa799fc38b3093b2f7b20494a54807b9745103b50e8813b9ba4004cb301bb21d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
