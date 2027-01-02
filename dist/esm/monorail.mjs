export const name="monorail";
export const id="dl_ad1728ba6148ab8189a3";
export const url=new URL("../icons/transport/public-transit/monorail/monorail.svg?v=dfe611b8021a1260393ea15b8d571b9e0068ee37bca52be2dc51199a53600cfb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
