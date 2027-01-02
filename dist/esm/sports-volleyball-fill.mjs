export const name="sports-volleyball-fill";
export const id="dl_872fc2ba942e43f1816d";
export const url=new URL("../icons/leisure/sports/sports-volleyball/sports-volleyball-fill.svg?v=0f2070daf1e9eb48bd2e5a4fe9ecee0c7fde519e43027c8196b47dddbd11e8f8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
