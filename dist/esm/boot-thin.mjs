export const name="boot-thin";
export const id="dl_7fe9395b64fd42ab878a";
export const url=new URL("../icons/leisure/fashion/boot/boot-thin.svg?v=6a0591cee5d4a4aba30889644f81d20eb2c84272b9755f0ad7e7a0039d0a91ae",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
