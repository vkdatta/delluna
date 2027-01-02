export const name="rocket-launch";
export const id="dl_5315ff9fc9fc4c5292a1";
export const url=new URL("../icons/nature/space-landscape-fire/rocket-launch/rocket-launch.svg?v=83241f02490c371837069a89c6c1a59966b5cb2d5c20f5847d98b3924465fef6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
