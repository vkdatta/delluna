export const name="arrow-right-thin";
export const id="dl_3e74be9e232f4377a7c0";
export const url=new URL("../icons/arrows/straight/arrow-right/arrow-right-thin.svg?v=73668e1468def2c7b5a135817f00f8cec5a9d4a3ce323aa03bf8ba7db93b7ef1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
