export const name="cooking-pot-bold";
export const id="dl_6e24ec2ab53b434e8c0d";
export const url=new URL("../icons/smart-home/appliances-kitchen/cooking-pot/cooking-pot-bold.svg?v=08e9680e8fc9885e912439636e379801e43768ee3172086e2d956883712562bd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
