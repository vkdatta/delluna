export const name="panorama-horizontal";
export const id="dl_cc9d9e326fa976b5b39b";
export const url=new URL("../icons/media/images-gallery/panorama-horizontal/panorama-horizontal.svg?v=5d4c6e40bf5df30af4501bebe45f3404bf13dc4e785a722e00ce1784f2b3651e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
