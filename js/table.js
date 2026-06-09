/*
github username: elliott-tinkler
elliott_tinkler@student.uml.edu
*/

var form = document.getElementById("form");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  var minCol = document.getElementById("minCol").value;
  var maxCol = document.getElementById("maxCol").value;
  var minRow = document.getElementById("minRow").value;
  var maxRow = document.getElementById("maxRow").value;

  clearTable();

  // Generate table if inputs are valid
  if (validateInputs(minCol, maxCol, minRow, maxRow)) {
    generateTable(minCol, maxCol, minRow, maxRow);
  }
});

function validateInputs(minCol, maxCol, minRow, maxRow) {
  // Clear error messages
  document.getElementById("errorMinCol").textContent = "";
  document.getElementById("errorMaxCol").textContent = "";
  document.getElementById("errorMinRow").textContent = "";
  document.getElementById("errorMaxRow").textContent = "";

  var valid = true;

  // Out of range validation for minimum column section (must be a number between -50 and 50)
  if (isNaN(minCol) || minCol < -50 || minCol > 50) {
    document.getElementById("errorMinCol").textContent =
      "Minimum Column Value must be a number between -50 and 50";
    valid = false;
  }

  // Out of range validation for maximum column section (must be a number between -50 and 50)
  if (isNaN(maxCol) || maxCol < -50 || maxCol > 50) {
    document.getElementById("errorMaxCol").textContent =
      "Maximum Column Value must be a number between -50 and 50";
    valid = false;
  }

  // Out of range validation for minimum column section (must be a number between -50 and 50)
  if (isNaN(minRow) || minRow < -50 || minRow > 50) {
    document.getElementById("errorMinRow").textContent =
      "Minimum Row Value must be a number between -50 and 50";
    valid = false;
  }

  // Out of range validation for maximum row section (must be a number between -50 and 50)
  if (isNaN(maxRow) || maxRow < -50 || maxRow > 50) {
    document.getElementById("errorMaxRow").textContent =
      "Maximum Row Value must be a number between -50 and 50";
    valid = false;
  }

  // Min values cannot exceed max values validation
  if (valid && minCol >= maxCol) {
    document.getElementById("errorMinCol").textContent =
      "Minimum Column Value must be less than Maximum Column Value";
    valid = false;
  }

  // Min values cannot exceed max values validation
  if (valid && minRow >= maxRow) {
    document.getElementById("errorMinRow").textContent =
      "Minimum Row Value must be less than Maximum Row Value";
    valid = false;
  }

  return valid;
}

// Generate matrix
function generateTable(minCol, maxCol, minRow, maxRow) {
  var table = document.createElement("table");

  // Create header row with column labels
  var thead = document.createElement("thead");
  var headerRow = document.createElement("tr");
  var cornerCell = document.createElement("th");
  cornerCell.textContent = "";
  headerRow.appendChild(cornerCell);

  // Horizontal element (but not a product)
  for (var i = minCol; i <= maxCol; i++) {
    var headerCell = document.createElement("th");
    headerCell.textContent = i;
    headerRow.appendChild(headerCell);
  }
  thead.appendChild(headerRow);
  table.appendChild(thead);

  // Create body with data rows
  var tbody = document.createElement("tbody");
  for (var i = minRow; i <= maxRow; i++) {
    var row = document.createElement("tr");

    // First element of row is a vertical element (but not a product)
    var rowLabel = document.createElement("th");
    rowLabel.textContent = i;
    row.appendChild(rowLabel);

    // Data cells (td)
    for (var j = minCol; j <= maxCol; j++) {
      var cell = document.createElement("td");
      cell.textContent = i * j;
      row.appendChild(cell);
    }
    tbody.appendChild(row);
  }
  table.appendChild(tbody);

  // Insert table into page
  container.appendChild(table);
}

// Simple clear table function
function clearTable() {
  var container = document.getElementById("container");
  container.innerHTML = "";
}
