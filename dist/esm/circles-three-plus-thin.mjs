export const name="circles-three-plus-thin";
export const id="dl_0df3c54eeb2841ff8713";
export const url=new URL("../icons/math/operators/circles-three-plus/circles-three-plus-thin.svg?v=544c47b7eb6b32c1a8274a77b5c1646e351a3cc5f51e460c7ee9d744417ebc03",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
