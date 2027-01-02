export const name="zodiac-western-sagittarius-fill";
export const id="dl_222acae9a50146048962";
export const url=new URL("../icons/icons/zodiac-western-sagittarius/zodiac-western-sagittarius-fill.svg?v=90bbb6c8077ccf2a32f38ef8f409b3a67b0e3fba0736d86fe54bf49da98ec2ca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
