export const name="zodiac-western-taurus-thin";
export const id="dl_2891a178b18a48d4a7c2";
export const url=new URL("../icons/icons/zodiac-western-taurus/zodiac-western-taurus-thin.svg?v=5ccfa34c8ba9b0a7f89d62c44d0ab5802da6a73bfef23cee411cd94fe6024b1e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
