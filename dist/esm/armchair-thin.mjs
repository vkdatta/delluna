export const name="armchair-thin";
export const id="dl_cdb57910d98d47619504";
export const url=new URL("../icons/smart-home/doors-windows-furniture/armchair/armchair-thin.svg?v=c79aea15a08cddd76c90daafaa2b3441e8a647776c34591051fcb3bd71627ca5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
