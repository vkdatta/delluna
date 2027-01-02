export const name="seat-window";
export const id="dl_9c297ae08771a87aaaf1";
export const url=new URL("../icons/transport/cars-road/seat-window/seat-window.svg?v=06b5f98219044eb3b4cedde418708fe3144a5dcf184561503f5a50b0ec6b5ed3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
