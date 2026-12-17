export const name="envelope-simple-open-light";
export const id="dl_b627f30f801f4a4a8849";
export const url=new URL("../icons/communication/email/envelope-simple-open/envelope-simple-open-light.svg?v=3cb841e3a6b0cb3b8b92ab764879395027c5b1971d9b23aaf16b87629df1c709",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
