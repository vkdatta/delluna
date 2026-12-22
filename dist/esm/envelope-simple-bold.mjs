export const name="envelope-simple-bold";
export const id="dl_6b67ae8935984bc79e9a";
export const url=new URL("../icons/communication/email/envelope-simple/envelope-simple-bold.svg?v=624396d3d14151b70e1a46a946ad20eb35dc16968de43f183574f4d684ffa667",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
