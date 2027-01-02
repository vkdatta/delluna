export const name="shades-closed-fill";
export const id="dl_b7311998cd63b6f074dc";
export const url=new URL("../icons/smart-home/doors-windows-furniture/shades-closed/shades-closed-fill.svg?v=63382496127faf0a568582f3e57727a0e33c70d552461ca1a226c6f8fc148c67",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
