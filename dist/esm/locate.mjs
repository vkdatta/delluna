export const name="locate";
export const id="dl_2217e06c1c104f7fba55";
export const url=new URL("../icons/mobile/cellular-signal/locate/locate.svg?v=a27d2a7ff5d5467b9520f9caffdb2eb9e9b583833955c5b2fa849a6cf69b1788",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
