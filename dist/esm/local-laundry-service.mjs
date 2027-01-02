export const name="local-laundry-service";
export const id="dl_9e2e5758ad1df003fec7";
export const url=new URL("../icons/smart-home/appliances-kitchen/local-laundry-service/local-laundry-service.svg?v=26d647195a19fc016a79ae7e80da84052fb00404caeed0f3c4f9dca56fc9f175",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
