export const name="text-a-underline";
export const id="dl_12136f36bd34d1ae388b";
export const url=new URL("../icons/text-editing/headings-fonts/text-a-underline/text-a-underline.svg?v=7a4e9ae67f2090bfec087f483b608a290c05ae95836a0f311020975a681d34e1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
