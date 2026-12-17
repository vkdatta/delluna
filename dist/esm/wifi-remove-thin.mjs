export const name="wifi-remove-thin";
export const id="dl_058b37f73e514b52bb48";
export const url=new URL("../icons/wifi-icons/wifi-remove/wifi-remove-thin.svg?v=cb24a5795da82e5a045562ad6ea488d195734440a94c303d73fbc7694c3ec8f8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
