export const name="short-stay-fill";
export const id="dl_74d355d559291a624523";
export const url=new URL("../icons/mobile/screen-display/short-stay/short-stay-fill.svg?v=60f68c458dc9cf8a4f1d0969f9e7770f3257bdb1ae5ec1c99ae7ecb353666488",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
