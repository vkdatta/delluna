export const name="tty";
export const id="dl_a5ac140efd6a16238cc3";
export const url=new URL("../icons/development/code/tty/tty.svg?v=3668f1267bec93ccbb7bcf1389a873cb57f8ea4531dd2553b4323f684a54042b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
