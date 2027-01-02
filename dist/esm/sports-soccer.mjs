export const name="sports-soccer";
export const id="dl_3f0de0c0f0c6c17e25dc";
export const url=new URL("../icons/leisure/sports/sports-soccer/sports-soccer.svg?v=f5da54934c59cf3a39fda972a53e7887f23657f764d7aba6081af8fb7a85747a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
