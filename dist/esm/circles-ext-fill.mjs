export const name="circles-ext-fill";
export const id="dl_0cc11e26aba130c21196";
export const url=new URL("../icons/shapes/basic-shapes/circles-ext/circles-ext-fill.svg?v=ac666e9e67cc7d0f9ac8e49eee5972bb99b31b2326d979b37292372a5d10e3c7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
