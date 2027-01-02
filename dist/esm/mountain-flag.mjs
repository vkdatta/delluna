export const name="mountain-flag";
export const id="dl_36030d2e9878e6802900";
export const url=new URL("../icons/nature/space-landscape-fire/mountain-flag/mountain-flag.svg?v=bfba3157440b07dd7fc9459c8673ac381c422b95f2e46b0269fc6c92ed59cfe0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
