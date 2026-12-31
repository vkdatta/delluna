export const name="panorama";
export const id="dl_1d3021917af442cd85af";
export const url=new URL("../icons/media/images-gallery/panorama/panorama.svg?v=1c17f4c4d915927dd4b31859b75809a6d4501611d4236fbbc5b14b13f53ee6c5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
