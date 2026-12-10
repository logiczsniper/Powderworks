function getPowderworksInputTableRow(): HTMLTableRowElement {
  const maybeAlreadyExistingRow = document.getElementById("powderworks-input-row") as HTMLTableRowElement;
  if (maybeAlreadyExistingRow) return maybeAlreadyExistingRow;

  const tr = document.createElement("tr");
  tr.setAttribute("id", "powderworks-input-row");

  const th = document.createElement("th");
  th.textContent = "Save game (via Powderworks)";
  tr.appendChild(th);

  const td = document.createElement("td");
  const input = document.createElement("input");
  input.type = "file";
  input.accept = ".png";
  input.addEventListener("change", (event) => {
    const fileInput = event.target as HTMLInputElement;
    if (fileInput.files && fileInput.files.length > 0) {
      const file = fileInput.files[0];
      console.log("Selected file:", file);
      // Handle the selected file here
    }
  });
  input.style.background = "#eee";
  input.style.borderRadius = "4px";
  input.style.border = "1px solid #eee";
  input.style.font = "12px / 14px 'ＭＳ ゴシック', 'Osaka-等幅', 'Monaco', 'Osaka-Mono', 'monospace'";
  input.style.margin = "2px 0";
  input.style.padding = "6px";

  td.appendChild(input);
  tr.appendChild(td);

  const th2 = document.createElement("th");

  const powderworksGet = document.createElement("input") as HTMLInputElement;
  powderworksGet.type = "SUBMIT";
  powderworksGet.value = "Get .png";
  powderworksGet.addEventListener("click", (event) => {
    event.preventDefault();
    console.log("Get .png button clicked");
    // Handle the button click here
  });
  th2.appendChild(powderworksGet);

  const powderworksSet = document.createElement("input") as HTMLInputElement;
  powderworksSet.type = "SUBMIT";
  powderworksSet.value = "Set .png";
  powderworksSet.addEventListener("click", (event) => {
    event.preventDefault();
    console.log("Set .png button clicked");
    // Handle the button click here
  });
  th2.appendChild(powderworksSet);

  tr.appendChild(th2);

  return tr;
}

export default defineContentScript({
  matches: [
    '*://*.dan-ball.jp/javagame/dust/*',
    '*://*.dan-ball.jp/en/javagame/dust/*',
    '*://*.dan-ball.jp/javagame/dust2/*',
    '*://*.dan-ball.jp/en/javagame/dust2/*',
  ],
  main() {
    console.log('[Powderworks] content script loaded:', window.location.pathname);

    const inputTable = document.getElementById("htbl") as HTMLTableElement;
    const inputTableBody = inputTable.querySelector("tbody") as HTMLTableSectionElement;
    const inputBox = document.getElementById("bun") as HTMLTextAreaElement;

    function inputBoxOnDragOver(event: DragEvent) {
      event.preventDefault();
    }

    function inputBoxOnDrop(event: DragEvent) {
      event.preventDefault();
      console.log('we here', event.dataTransfer)
      inputBox.value += "yo";
    }

    inputBox.addEventListener("dragover", inputBoxOnDragOver);
    inputBox.addEventListener("drop", inputBoxOnDrop);

    inputTableBody.appendChild(getPowderworksInputTableRow());
  },
});
