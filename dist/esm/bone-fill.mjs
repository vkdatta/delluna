export const name="bone-fill";
export const id="dl_37b8d9f3a819493aa5b2";
export const url=new URL("../icons/nature/animals-insects/bone/bone-fill.svg?v=f8fb5eba68e6a52bfc6d7c5a94c4a302b28f0d79495b3576fe3532101af7382f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
