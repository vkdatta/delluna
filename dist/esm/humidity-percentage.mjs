export const name="humidity-percentage";
export const id="dl_1ed14a38640dbf047934";
export const url=new URL("../icons/smart-home/climate-hvac/humidity-percentage/humidity-percentage.svg?v=83c701ebad5a25e38f37aa133233900f7e2a4ba200bf899eb6efd9fd80eb6305",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
