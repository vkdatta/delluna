export const name="notion-logo-fill";
export const id="dl_52985aba6af549138314";
export const url=new URL("../icons/brands/logos/notion-logo/notion-logo-fill.svg?v=b10ba015fec147eb3695cc193fea4ab9267a21faf34ff870cabdad6ae51a3c9b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
