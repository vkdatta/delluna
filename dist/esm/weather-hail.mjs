export const name="weather-hail";
export const id="dl_f1574690df04c03fbd7c";
export const url=new URL("../icons/nature/weather/weather-hail/weather-hail.svg?v=3b72f42a9e4814ab21bf019cc4790c6567d0a8fc2dbf93e2e44035f26dcdb21b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
