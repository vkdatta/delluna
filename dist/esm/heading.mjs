export const name="heading";
export const id="dl_3a3f86cfea034fe1a4d1";
export const url=new URL("../icons/text-editing/headings-fonts/heading/heading.svg?v=b347ab3a5c0dcc32da2b35a1217d105e7a7fce4007e131cdc2bb48cb94c53c33",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
