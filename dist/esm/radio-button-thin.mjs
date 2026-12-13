export const name="radio-button-thin";
export const id="dl_e1b90fdde7f044e6800d";
export const url=new URL("../icons/ui/selection-controls/radio-button/radio-button-thin.svg?v=765438a26a2a227f1d379cbedb021267c1d67f5434d2d77a2ed40ed23cf93875",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
