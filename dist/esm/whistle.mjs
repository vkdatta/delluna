export const name="whistle";
export const id="dl_f30d64eed99549b3ad82";
export const url=new URL("../icons/leisure/sports/whistle/whistle.svg?v=3a630664a76f9897344e4b302b15d98c4823eebcc9d967a565e544a102d7ee7e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
