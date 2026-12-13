export const name="arrow-line-up-right-thin";
export const id="dl_a40a9c4618344ba988cc";
export const url=new URL("../icons/arrows/straight/arrow-line-up-right/arrow-line-up-right-thin.svg?v=b3dcffdb37cc9c5e1965d6751f55726a8a9382dad6dc7d0814eb718e2ed3ffc4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
