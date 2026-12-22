export const name="bath-outdoor-fill";
export const id="dl_921e9dc15028706c46c0";
export const url=new URL("../icons/smart-home/appliances-kitchen/bath-outdoor/bath-outdoor-fill.svg?v=1fc463112e057504b05ac5805dc150ccee0814e5909a09715a017cd8b05897a6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
