export const name="envelope-open-thin";
export const id="dl_096feb547cc441cfb82d";
export const url=new URL("../icons/communication/email/envelope-open/envelope-open-thin.svg?v=fc7085b2ec9468399d9ed15d1d588eb6bca9cacb8018066951e76c2e9c49a323",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
