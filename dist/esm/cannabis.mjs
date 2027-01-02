export const name="cannabis";
export const id="dl_0138891c55e13873ab08";
export const url=new URL("../icons/health-medical/medical-care/cannabis/cannabis.svg?v=0a57516c44956d620ce1f0474223a9b00da39b2c7bb09c1b4cebe6f7348fa1e8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
