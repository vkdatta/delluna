export const name="thermometer_loss";
export const id="dl_2840ae3442c599234cdd";
export const url=new URL("../icons/nature/weather/thermometer_loss/thermometer_loss.svg?v=e2ffeb1b9dba8f4575aac22d6eb01304df608856d332edce84ca641248658c80",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
