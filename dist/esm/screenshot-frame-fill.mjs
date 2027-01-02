export const name="screenshot-frame-fill";
export const id="dl_4fbc22ead63acf7fa364";
export const url=new URL("../icons/mobile/screen-display/screenshot-frame/screenshot-frame-fill.svg?v=274aeeb69d6d1abeb1d0e6d0fd6d545b718dc9ec1f2c609297dcf79fdc1b17fb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
