export const name="skillet-cooktop-fill";
export const id="dl_e3a7a70f76a231655c98";
export const url=new URL("../icons/smart-home/appliances-kitchen/skillet-cooktop/skillet-cooktop-fill.svg?v=c5c4d136bf32bca29f7f3822de7521774ecee3c34005e6fd9bccbb9f75cd8cd4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
