export const name="iframe";
export const id="dl_b983809a5f3ecec5a24c";
export const url=new URL("../icons/development/code/iframe/iframe.svg?v=3ba138ebe4ea8c9359e43390697c45b7526f2c49613fab0c696021c363ffd099",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
