export const name="flow-arrow-thin";
export const id="dl_4ab2cb26ccaf4059b905";
export const url=new URL("../icons/arrows/straight/flow-arrow/flow-arrow-thin.svg?v=816b191074e36e5d9961b870115c4a701cb499556ba624a7dc66ab3e16464511",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
