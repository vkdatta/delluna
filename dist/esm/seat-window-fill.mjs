export const name="seat-window-fill";
export const id="dl_83d0e877232aeb13a774";
export const url=new URL("../icons/transport/cars-road/seat-window/seat-window-fill.svg?v=1debd27402d3b5879c5b94a5aa6973367c5a1cc40f2bca3364b5262dde53cfec",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
