export const name="bottom-app-bar";
export const id="dl_c354eeddbc7977d03ef3";
export const url=new URL("../icons/mobile/apps/bottom-app-bar/bottom-app-bar.svg?v=049226f04a45f58583cde26e9f28078b711c52179d4f31dd74e360dfc76305d2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
