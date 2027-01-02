export const name="face-2";
export const id="dl_53a3aa2a05acfcca042c";
export const url=new URL("../icons/people/faces-emotions/face-2/face-2.svg?v=d71d03ce731207e30ff606207fe4b94bde3be8db09b245ef91ebaf0586016d2c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
