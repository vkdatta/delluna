export const name="arrow-square-left-thin";
export const id="dl_b189c134755c4d16aece";
export const url=new URL("../icons/arrows/in-circle-square/arrow-square-left/arrow-square-left-thin.svg?v=5756ad8e89215543962fde81703cda3b049aa6a30877ea1c00a57e6ad1206624",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
