async function loadData() {
  const res = await fetch("/dashboard/patients");
  const json = await res.json();

  const tbody = document.querySelector("tbody");
  tbody.innerHTML = "";

  json.data.forEach(row => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${row.cid}</td>
      <td>${row.name}</td>
      <td>${row.phone}</td>
      <td>${row.userId}</td>
      <td>${row.date}</td>
    `;

    tbody.appendChild(tr);
  });
}