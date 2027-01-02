export const name="zodiac-western-sagittarius";
export const id="dl_312f89347c7644819dcf";
export const url=new URL("../icons/icons/zodiac-western-sagittarius/zodiac-western-sagittarius.svg?v=69506638dae710c8707659669b3efc3f31033d2daf31001487c8a40db53d16e1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
