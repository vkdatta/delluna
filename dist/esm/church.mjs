export const name="church";
export const id="dl_37e4583637a43862f1b2";
export const url=new URL("../icons/maps-places/buildings/church/church.svg?v=522daca3077e982c559ada766d314faf3244a2f8eab8b1f5fe67f44f99d17904",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
