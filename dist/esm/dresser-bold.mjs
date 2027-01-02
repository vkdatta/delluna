export const name="dresser-bold";
export const id="dl_1c17e52e18c04108a729";
export const url=new URL("../icons/smart-home/doors-windows-furniture/dresser/dresser-bold.svg?v=3d501d8bbfbb7b61b4f6611554b44b1ed136e3a0bcc04130c64f8fad5d66baf0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
