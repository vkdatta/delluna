export const name="zodiac-indian-kanya-fill";
export const id="dl_a228b554765048ddb897";
export const url=new URL("../icons/icons/zodiac-indian-kanya/zodiac-indian-kanya-fill.svg?v=ba9e2309d822a8d39ae460d8fdd4170a8676e00bc7e1d803c5cd6f037e34e13a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
