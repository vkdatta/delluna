export const name="arrow-line-down-right-thin";
export const id="dl_adc1a57d2ca348029391";
export const url=new URL("../icons/arrows/straight/arrow-line-down-right/arrow-line-down-right-thin.svg?v=4a4b57ecf86ae9f9134406fc3ffa35cff07e2f92b7ca89a6147bf01298e599f6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
