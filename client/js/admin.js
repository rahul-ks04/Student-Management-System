async function getStaff() {
    const token = localStorage.getItem("access_token");

    const res = await fetch("http://localhost:3000/admin/get-staff", {
        method: "GET",
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    const data = await res.json();
    document.getElementById("output").innerText =
        JSON.stringify(data, null, 2);
}
