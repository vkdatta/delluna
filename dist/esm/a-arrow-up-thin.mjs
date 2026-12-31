export const name="a-arrow-up-thin";
export const id="dl_1071e21e93214dce914e";
export const url=new URL("../icons/arrows/straight/a-arrow-up/a-arrow-up-thin.svg?v=a5ecf6cf2c66a36e1030da5914563560bd4b97a942b4a1573257161524833c55",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
