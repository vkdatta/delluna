export const name="tty-fill";
export const id="dl_a3ed6d227f3065b55808";
export const url=new URL("../icons/development/code/tty/tty-fill.svg?v=f647151048d04c3777afdbb60534786b7cca21de5b68d7969db183e14f798ac6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
