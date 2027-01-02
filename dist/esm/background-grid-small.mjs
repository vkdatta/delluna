export const name="background-grid-small";
export const id="dl_ab6e2dbf147662ce2ba0";
export const url=new URL("../icons/text-editing/tables/background-grid-small/background-grid-small.svg?v=698627a3ac9c14a5d11d05ab391fef4cc044eb161afc810b53a28bc50ed585c0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
