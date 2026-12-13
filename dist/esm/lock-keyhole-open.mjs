export const name="lock-keyhole-open";
export const id="dl_51674b7851a64b4e8a28";
export const url=new URL("../icons/security/locks/lock-keyhole-open/lock-keyhole-open.svg?v=6e7f44955d536aeed307f76c21e3af6706a626ec3966984a45d6c3a0c9f298b3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
