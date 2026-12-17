export const name="arrow-circle-right-fill";
export const id="dl_c6b98316657f4fc9ab42";
export const url=new URL("../icons/arrows/in-circle-square/arrow-circle-right/arrow-circle-right-fill.svg?v=40439fb47cf5c306f485b82bd9a2b0856783ba2493b39f500a11b8168da98d5f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
