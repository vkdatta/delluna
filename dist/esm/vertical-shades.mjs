export const name="vertical-shades";
export const id="dl_824f81b3ce727a621da2";
export const url=new URL("../icons/smart-home/doors-windows-furniture/vertical-shades/vertical-shades.svg?v=8e2c8430a96686db8b111056dfb7a3736503f6b059c2f2e47349172f93a0b98c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
