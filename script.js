console.log("JS Loaded");

let chartInstance = null; // to avoid duplicate chart

async function fetchData() {
    console.log("Button Clicked");

    try {
        let response = await fetch("https://fedskillstest.coalitiontechnologies.workers.dev", {
            method: "GET",
            headers: {
                "Authorization": "Basic " + btoa("coalition:skills-test")
            }
        });

        let data = await response.json();
        console.log("API Data:", data);

        // Find Jessica Taylor
        let patient = data.find(p => p.name === "Jessica Taylor");

        if (!patient) {
            console.log("Jessica not found");
            return;
        }

        // Update UI
        document.getElementById("name").innerText = patient.name;
        document.getElementById("age").innerText = patient.age;
        document.getElementById("gender").innerText = patient.gender;
        document.getElementById("heartRate").innerText = patient.heart_rate;
        document.getElementById("temperature").innerText = patient.temperature;
        document.getElementById("bloodPressure").innerText = patient.blood_pressure;

        console.log("UI Updated");

        // 🔥 GRAPH DATA (dummy or modify if API gives history)
        let labels = ["Jan", "Feb", "Mar", "Apr", "May"];
        let bpData = [120, 125, 130, 128, 135];

        // Destroy previous chart if exists
        if (chartInstance) {
            chartInstance.destroy();
        }

        let ctx = document.getElementById("bpChart").getContext("2d");

        chartInstance = new Chart(ctx, {
            type: "line",
            data: {
                labels: labels,
                datasets: [{
                    label: "Blood Pressure",
                    data: bpData,
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true
            }
        });

    } catch (error) {
        console.log("Error:", error);
    }
}