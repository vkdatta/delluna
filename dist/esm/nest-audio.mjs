export const name="nest-audio";
export const id="dl_ec74a44c772dd83ec85c";
export const url=new URL("../icons/smart-home/nest-devices/nest-audio/nest-audio.svg?v=9da5416d1558f5e271c788295639d41e530b3bce3ca1b96c363f8569ae9ef9ad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
