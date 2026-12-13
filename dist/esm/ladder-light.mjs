export const name="ladder-light";
export const id="dl_9d980fb15b8f4e09ad93";
export const url=new URL("../icons/tools-energy/hand-tools/ladder/ladder-light.svg?v=dde60ad11fe5a411c849b7943ea43eacc83c9f1209d89bbb71bd1dfc4a802db0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
