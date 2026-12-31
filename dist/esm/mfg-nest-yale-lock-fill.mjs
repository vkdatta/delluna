export const name="mfg-nest-yale-lock-fill";
export const id="dl_870ea3e203968931e550";
export const url=new URL("../icons/smart-home/nest-devices/mfg-nest-yale-lock/mfg-nest-yale-lock-fill.svg?v=cb08afdfd462fdaea911effeb2ad3525e2996435425022216bf18f7e909913f7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
