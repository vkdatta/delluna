export const name="on-device-training";
export const id="dl_3ffa35860113bcc98042";
export const url=new URL("../icons/development/ai-robots/on-device-training/on-device-training.svg?v=8866fb5eeb2cdf1b32e9f51345daa08ce76dab4629db297745a95f2934b3b7d9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
