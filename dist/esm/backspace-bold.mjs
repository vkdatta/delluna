export const name="backspace-bold";
export const id="dl_d22a9c672aaa4e69b030";
export const url=new URL("../icons/ui/actions/backspace/backspace-bold.svg?v=4c217d6c5cbc1ed1830096f6050486c65140fd5514a692e6239d439657ee0623",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
