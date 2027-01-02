export const name="weekend";
export const id="dl_8510b491259a6cc53e5a";
export const url=new URL("../icons/smart-home/doors-windows-furniture/weekend/weekend.svg?v=506a851cd476359df1cb0ae4dafff9ce69b91db9a8074493e84194021a21a93c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
