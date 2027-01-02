export const name="restore-from-trash";
export const id="dl_d9b6602e4df61be256b4";
export const url=new URL("../icons/ui/actions/restore-from-trash/restore-from-trash.svg?v=fdfc217900e061b4849bb19bff1e9f66f9df5167e19fb7a280a40b56dd76529d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
