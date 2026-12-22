export const name="macro_auto";
export const id="dl_ea3e7bd46f66b86491d5";
export const url=new URL("../icons/media/image-editing/macro_auto/macro_auto.svg?v=c1d586d3b37f13d790d586b8523fd79aa7595c053458557fb417b2bb040529e7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
