export const name="robot-duotone";
export const id="dl_8dc2929b654441cab6d3";
export const url=new URL("../icons/development/ai-robots/robot/robot-duotone.svg?v=7674bf6dd6c2a4f09bbf3989e915e17edd9804c45e14d0a95edadc5505fda1b3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
