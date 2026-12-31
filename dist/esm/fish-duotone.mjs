export const name="fish-duotone";
export const id="dl_1d7b7c0eb9d64b558ab2";
export const url=new URL("../icons/nature/animals-insects/fish/fish-duotone.svg?v=b3de2e6bcd4e1a4d29a621efdad3ffdd28bf6a2ae7aeeac66f95093b27fe9219",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
