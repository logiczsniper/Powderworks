const POWDER_WORKS_INPUT_ROW_ID = "powderworks-input-row";

function getInputTable(): HTMLTableElement {
  const inputTable = document.getElementById("htbl") as HTMLTableElement;
  if (!inputTable) {
    throw new Error("Input table not found! User is probably not logged in or on the wrong page.");
  }
  return inputTable;
}

function getInputTableBody(): HTMLTableSectionElement {
  try {
    const inputTable = getInputTable();
    const inputTableBody = inputTable.querySelector("tbody") as HTMLTableSectionElement;
    return inputTableBody;
  } catch (error) {
    throw error;
  }
}

export function appendRowToInputTableBodyIfNotPresent(): boolean {
  const inputTableBody = getInputTableBody();
  if (!inputTableBody.querySelector(`#${POWDER_WORKS_INPUT_ROW_ID}`)) {
    inputTableBody.appendChild(buildInputTableBodyRow());
    return true;
  }
  return false;
}

function buildInputTableBodyRow(): HTMLTableRowElement {
  const tr = document.createElement("tr");
  tr.setAttribute("id", POWDER_WORKS_INPUT_ROW_ID);
  tr.appendChild(buildInputTableBodyRowHeader());

  const td = document.createElement("td");
  td.appendChild(buildFileInput());
  tr.appendChild(td);

  const th2 = document.createElement("th");
  th2.appendChild(buildGetButton());
  th2.appendChild(buildSetButton());
  tr.appendChild(th2);

  return tr;
}

function buildInputTableBodyRowHeader(): HTMLTableCellElement {
  const th = document.createElement("th");
  th.textContent = t("saveGameViaPowderworks");
  return th;
}

function buildFileInput(): HTMLInputElement {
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

  return input;
}

function buildGetButton(): HTMLInputElement {
  const getButton = document.createElement("input") as HTMLInputElement;
  getButton.type = "SUBMIT";
  getButton.value = t("get");
  getButton.addEventListener("click", (event) => {
    event.preventDefault();
    console.log("Get .png button clicked");
    // Handle the button click here
  });
  return getButton;
}

function buildSetButton(): HTMLInputElement {
  const setButton = document.createElement("input") as HTMLInputElement;
  setButton.type = "SUBMIT";
  setButton.value = t("set");
  setButton.addEventListener("click", (event) => {
    event.preventDefault();
    console.log("Set .png button clicked");
    // Handle the button click here
  });
  return setButton;
}
