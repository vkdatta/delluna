export const name="weather-snowy";
export const id="dl_576351b705f953b69a42";
export const url=new URL("../icons/nature/weather/weather-snowy/weather-snowy.svg?v=661a0be466ec137c23e083b298d7b7e15b506ad211cc1ff40778e6a6faf087c1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
