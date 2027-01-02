export const name="sports-basketball-fill";
export const id="dl_517740d7b7a81be1e46c";
export const url=new URL("../icons/leisure/sports/sports-basketball/sports-basketball-fill.svg?v=53a3e017ba1dca2ac4d0ef6096443a8541ad81f03c8e48948b071bf2f97ba2fe",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
