export const name="background-grid-small-fill";
export const id="dl_fa6e6a3fc95fad135bae";
export const url=new URL("../icons/text-editing/tables/background-grid-small/background-grid-small-fill.svg?v=4b2b45709311be6dd7400d20ec7debe751d7cf6c6516260738aec4ba3d51d17c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
