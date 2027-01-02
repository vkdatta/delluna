export const name="female-fill";
export const id="dl_d10a72b936a20aeab0d2";
export const url=new URL("../icons/people/body-demographics/female/female-fill.svg?v=5fed8b8afe0b3f9881ebd8f3b89d6044bec503e46eaead08a8b63a1a76aa0baf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
