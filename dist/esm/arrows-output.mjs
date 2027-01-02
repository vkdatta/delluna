export const name="arrows-output";
export const id="dl_7c9178b1bd9d3962a7a1";
export const url=new URL("../icons/arrows/swap-sync/arrows-output/arrows-output.svg?v=16f0bc585205e8bfb93b90fcfdb8639379ca8da000e65036d706dd75bcdb42fa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
