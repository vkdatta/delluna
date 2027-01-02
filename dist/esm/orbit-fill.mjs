export const name="orbit-fill";
export const id="dl_abc5b64015db71e7e33c";
export const url=new URL("../icons/nature/space-landscape-fire/orbit/orbit-fill.svg?v=1caf3eb670b3aead27e2cf15c5c139124dbe38a083863d6edc7497752b419aba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
