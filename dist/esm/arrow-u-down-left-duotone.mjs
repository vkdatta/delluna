export const name="arrow-u-down-left-duotone";
export const id="dl_6710836af46342c783b2";
export const url=new URL("../icons/arrows/straight/arrow-u-down-left/arrow-u-down-left-duotone.svg?v=4d24a300c0fddf7684673440bcdc16b6cb657a2e413da89891abf4758de872a3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
