export const name="60fps";
export const id="dl_328d35e5050928752235";
export const url=new URL("../icons/media/video-resolution/60fps/60fps.svg?v=0d43c0c2be725168086c30d15da4032457bd7f4c9b1217b939af9721d1adbe79",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
