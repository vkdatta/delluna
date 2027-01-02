export const name="multicooker-fill";
export const id="dl_c8bed8db2eebac4ec447";
export const url=new URL("../icons/smart-home/appliances-kitchen/multicooker/multicooker-fill.svg?v=d004ed0838893c52e8265da3de37f4d22145f2fc7e788bebaf9695bdf70c1ad7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
