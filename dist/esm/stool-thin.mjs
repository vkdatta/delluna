export const name="stool-thin";
export const id="dl_393e002cedc0002c98a6";
export const url=new URL("../icons/smart-home/doors-windows-furniture/stool/stool-thin.svg?v=32c1c6282510f6df88073e2336ed6e8249262041c832e8adcc16923f124d9528",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
