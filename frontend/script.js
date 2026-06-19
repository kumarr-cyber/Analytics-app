async function loadData() {
    try {
        let response = await fetch("http://localhost:5000/api/analytics");

        let data = await response.json();

        let rows = "";

        data.forEach(item => {
            rows += `
                <tr>
                    <td>${item.id}</td>
                    <td>${item.visitors}</td>
                    <td>${item.sales}</td>
                </tr>
            `;
        });

        document.getElementById("tableData").innerHTML = rows;

    } catch (error) {
        console.log(error);
        alert("Failed to load data");
    }
}