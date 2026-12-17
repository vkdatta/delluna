export const name="wifi-remove-bold";
export const id="dl_65a9221c5a4a4e71907c";
export const url=new URL("../icons/wifi-icons/wifi-remove/wifi-remove-bold.svg?v=a4f0227d5159b574da543c49399e3f5b9e84ead7504fbab58379640bb2bb310a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
