export const name="coffee-maker-fill";
export const id="dl_86605efc3a4dfc7f9c2a";
export const url=new URL("../icons/smart-home/appliances-kitchen/coffee-maker/coffee-maker-fill.svg?v=91dbfe50256282853127f72da330b0f8ad47d243824c493420e1dfe4f0463b0e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
