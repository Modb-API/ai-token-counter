"use strict";
const $ = (id) => document.getElementById(id),
  form = document.querySelector("form"),
  inputs = [...form.querySelectorAll("input,textarea,select")];
const json = (obj) => JSON.stringify(obj, null, 2);
function validModel(model) {
  if (!/^[a-zA-Z0-9][a-zA-Z0-9._/-]{0,149}$/.test(model))
    throw Error("请核对模型 ID。");
}
let sequence = 0;

async function compute([a, b, c, d, e, f, g, h, i]) {
  const ids = globalThis["GPTTokenizer_" + b].encode(a, {
    disallowedSpecial: new Set(),
  });
  return [
    `${ids.length} Token · $${((ids.length * c * d) / 1e6).toFixed(8)}`,
    `UTF-8：${new TextEncoder().encode(a).length} 字节\n${d} 次：${ids.length * d} Token\n\nToken ID\n${ids.join(" · ")}`,
  ];
}
async function render() {
  const run = ++sequence;
  $("status").textContent = "";
  try {
    if (
      !form.checkValidity() ||
      inputs.some((x) => x.required && x.type === "textarea" && !x.value.trim())
    )
      throw Error("请填写必填项，并检查数字范围。");
    const [title, result, note = ""] = await compute(
      inputs.map((x) => (x.type === "number" ? x.valueAsNumber : x.value)),
    );
    if (run !== sequence) return;
    $("headline").textContent = title;
    $("output").textContent = result;
    $("tip").textContent = note;
    $("copy").disabled = false;
  } catch (error) {
    if (run !== sequence) return;
    $("headline").textContent = "请检查输入";
    $("output").textContent = error.message;
    $("tip").textContent = "";
    $("copy").disabled = true;
  }
}
form.addEventListener("input", render);
form.addEventListener("reset", () => queueMicrotask(render));
form.addEventListener("submit", (event) => event.preventDefault());
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("output").textContent);
    $("status").textContent = "已复制";
  } catch {
    const range = document.createRange();
    range.selectNodeContents($("output"));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    $("status").textContent = "已选中，请手动复制";
  }
};
render();
