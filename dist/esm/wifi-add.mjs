export const name="wifi-add";
export const id="dl_0b4e039749844ca7afc4";
export const url=new URL("../icons/wifi-icons/wifi-add/wifi-add.svg?v=3a4fccf35f37d9bec95154bc242c234e0333795bc9be4fd1637d2db982dbb054",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
