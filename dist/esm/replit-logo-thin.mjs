export const name="replit-logo-thin";
export const id="dl_b1a51990440a4ee7b0dc";
export const url=new URL("../icons/brands/logos/replit-logo/replit-logo-thin.svg?v=e494c543af2cda148639e0eae103744f79fbd669d0c6b941758b3fb78ed1dd23",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
