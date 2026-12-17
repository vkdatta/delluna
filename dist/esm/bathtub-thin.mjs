export const name="bathtub-thin";
export const id="dl_a964920448d449ccae3c";
export const url=new URL("../icons/smart-home/appliances-kitchen/bathtub/bathtub-thin.svg?v=4e9444f2536d0fab4d3136a3d6b93126838bf36e9ab09f34e8508a7288f2541b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
