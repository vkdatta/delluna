export const name="chair-counter";
export const id="dl_9e144803a527b22a3d49";
export const url=new URL("../icons/smart-home/doors-windows-furniture/chair-counter/chair-counter.svg?v=e8881d205fa97c02d1456f0f45ffeb17d807474e68092d942b853e829f85ac68",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
