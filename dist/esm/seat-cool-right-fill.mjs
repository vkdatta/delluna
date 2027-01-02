export const name="seat-cool-right-fill";
export const id="dl_a352183d10b7a73ced2f";
export const url=new URL("../icons/transport/cars-road/seat-cool-right/seat-cool-right-fill.svg?v=14d9eb36f3b4037c01de951ac75e11cbf602fc0b53da153db94480fefbf8be07",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
