export const name="gamepad";
export const id="dl_090ea89e5a7bcd7c17eb";
export const url=new URL("../icons/leisure/games-toys/gamepad/gamepad.svg?v=271c9e75140d30909d3d069225e304bf16d5f5b67b20829b01f8422293b0501a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
