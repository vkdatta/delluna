export const name="panorama-wide-angle-fill";
export const id="dl_55a0cc4ddad9389ef605";
export const url=new URL("../icons/media/images-gallery/panorama-wide-angle/panorama-wide-angle-fill.svg?v=e08da3c84413240b5c2cba253727c3c3bee871bfea1baeb5d90dcc7bf6ee4613",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
