export const name="emoticon-fill";
export const id="dl_4491bbbacae0c73dcff8";
export const url=new URL("../icons/people/faces-emotions/emoticon/emoticon-fill.svg?v=3921367663cbc6a881f70f95df04d0729f2184ee579b2fb8fbdf6dc40018a48e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
