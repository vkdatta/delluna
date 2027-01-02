export const name="sports-gymnastics-fill";
export const id="dl_21f10e0dfc5f2c87f97d";
export const url=new URL("../icons/leisure/sports/sports-gymnastics/sports-gymnastics-fill.svg?v=2571ede7a47e09234fef3cd80876fbb4d88206c97e0606c2c16cc23ca6b0c9cc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
