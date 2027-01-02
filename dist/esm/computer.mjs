export const name="computer";
export const id="dl_d7578534824cce554431";
export const url=new URL("../icons/devices/computers/computer/computer.svg?v=1772b79a540b7f8660fb775fdb4c6cff665142d57c6bea2a957e53654f43616c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
