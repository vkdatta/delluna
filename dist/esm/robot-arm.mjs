export const name="robot-arm";
export const id="dl_415448ee1bc34db78d1b";
export const url=new URL("../icons/development/ai-robots/robot-arm/robot-arm.svg?v=641898ea5e98b2bfcc2f1b2c26efe0e82ad6cb2a3d2bea5b14424e4770e4cda4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
