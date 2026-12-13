export const name="lock-key-duotone";
export const id="dl_89822f7fd07a46a383be";
export const url=new URL("../icons/security/locks/lock-key/lock-key-duotone.svg?v=f2359ca4afe2cb03d25e9ce10cf088a046102cee60f5613dfed7d3f228c97c39",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
