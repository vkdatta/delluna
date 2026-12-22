export const name="stylus-fountain-pen";
export const id="dl_8e84a947e24fbbc9a054";
export const url=new URL("../icons/drawing-design/drawing-tools/stylus-fountain-pen/stylus-fountain-pen.svg?v=c409b075b8a23b145593b511bd706d5841e7078f4093a2bbcd3a911b1fd29bcf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
