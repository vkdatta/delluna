export const name="airline-seat-legroom-extra-light";
export const id="dl_ceeced36ae0f44e580d3";
export const url=new URL("../icons/icons/airline-seat-legroom-extra/airline-seat-legroom-extra-light.svg?v=2a2319250ae0417f91718dcf0f32d028e01e5115d7895c68e3053834bbd71cc4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
