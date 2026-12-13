export const name="arrow-up-lucide";
export const id="dl_e67a3431097645399d61";
export const url=new URL("../icons/arrows/straight/arrow-up-lucide/arrow-up-lucide.svg?v=1d0a5a86f5f2a92edf39c391f4e6f513c960d55ff95ff2c35ba1c482ea2415b2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
