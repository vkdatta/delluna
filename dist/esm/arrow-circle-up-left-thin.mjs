export const name="arrow-circle-up-left-thin";
export const id="dl_5b268098f7ab409d847e";
export const url=new URL("../icons/arrows/in-circle-square/arrow-circle-up-left/arrow-circle-up-left-thin.svg?v=651140385d14c8afa0d7be1a7f0bcf8a0e3e52666f885a7aa4455ebaac58ddce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
