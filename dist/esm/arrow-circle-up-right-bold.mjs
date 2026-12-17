export const name="arrow-circle-up-right-bold";
export const id="dl_8ed03b5561424b51a73a";
export const url=new URL("../icons/arrows/in-circle-square/arrow-circle-up-right/arrow-circle-up-right-bold.svg?v=5593e29cbaa2dbd4e14908854202a3aff0e69840bec6e802d9accb9a13d581a8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
