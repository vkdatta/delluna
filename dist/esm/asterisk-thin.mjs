export const name="asterisk-thin";
export const id="dl_1158260503a14effbfa5";
export const url=new URL("../icons/symbols/flags-signs/asterisk/asterisk-thin.svg?v=21bc47b2c51260dc2672d23049225f45237e3a5669e3c99aa255c7657f524419",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
