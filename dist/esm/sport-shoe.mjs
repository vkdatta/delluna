export const name="sport-shoe";
export const id="dl_fa084c329ea14673baa4";
export const url=new URL("../icons/leisure/fashion/sport-shoe/sport-shoe.svg?v=1579225e8ff812e8d7c7768cfffc64da20cef9de58e98daf04e88b9a53d06f26",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
