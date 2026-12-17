export const name="air-vent";
export const id="dl_6829cf83da0d41e0b4be";
export const url=new URL("../icons/nature/weather/air-vent/air-vent.svg?v=d6f4034db056dd8b8d7181937662e179de224b3bd72c5e88802f834f08c5e056",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
