export const name="infinity";
export const id="dl_7fabe8b697f140b5a5ea";
export const url=new URL("../icons/symbols/flags-signs/infinity/infinity.svg?v=e6c3d6bfd63eee490d528d1aa1ca01058ae5a15f83bb070f4e9eeb910ab28335",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
