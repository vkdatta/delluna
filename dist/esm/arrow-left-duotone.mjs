export const name="arrow-left-duotone";
export const id="dl_2c98246063764a729a49";
export const url=new URL("../icons/arrows/straight/arrow-left/arrow-left-duotone.svg?v=d9b9a505ce3f1240e989bac22aa2b4ba0458f580e2a5a8843c37de4a9cdc63a8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
