const button = document.querySelector("button");
const input = document.querySelector("input");
const h1 = document.querySelector("h1");
const select = document.querySelector("select");
select.addEventListener("change", (e) => {
  h1.innerHTML = select.value;
});
input.addEventListener("input", () => {
  console.log(input.value);
});
