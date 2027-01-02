export const name="desktop-tower-thin";
export const id="dl_0e240f13d7f54571ac1c";
export const url=new URL("../icons/devices/computers/desktop-tower/desktop-tower-thin.svg?v=1db1023379e11bdeadddc93fb20a53acb92d22d5e847f6db00d9dcd07c423d3c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
