export const name="arrow-up-z-a";
export const id="dl_37ce1c38dab34613bb11";
export const url=new URL("../icons/arrows/straight/arrow-up-z-a/arrow-up-z-a.svg?v=56643275ab576ba65e0e25a5b17bb9198721a70b2e6e7e0300d1e871b4abff31",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
