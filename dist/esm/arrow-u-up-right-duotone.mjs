export const name="arrow-u-up-right-duotone";
export const id="dl_7b64b22dac52488fbee9";
export const url=new URL("../icons/arrows/straight/arrow-u-up-right/arrow-u-up-right-duotone.svg?v=25d375dd48f9773eb2dc7e5ddb96ee0605d454d58fc61de85601213e4f91cf4f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
