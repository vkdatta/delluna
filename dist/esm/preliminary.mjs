export const name="preliminary";
export const id="dl_7a6c218f7f59b4e28db3";
export const url=new URL("../icons/misc/other/preliminary/preliminary.svg?v=3bb84967db9b73d1b1d1ab613dd4f3c3c4d6f3c6712f6d67c457e6bd0ddf54e3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
