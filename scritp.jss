let resources = JSON.parse(localStorage.getItem("resources")) || [];

function addResource() {
    const name = document.getElementById("resourceName").value;
    const category = document.getElementById("resourceCategory").value;
    const description = document.getElementById("resourceDescription").value;
    const link = document.getElementById("resourceLink").value;

    if (name === "" || category === "" || description === "") {
        alert("Please fill all required fields!");
        return;
    }

    const resource = {
        id: Date.now(),
        name: name,
        category: category,
        description: description,
        link: link
    };

    resources.push(resource);

    localStorage.setItem("resources", JSON.stringify(resources));

    clearForm();
    displayResources();
}

function displayResources(resourceArray = resources) {
    const resourceList = document.getElementById("resourceList");

    resourceList.innerHTML = "";

    if (resourceArray.length === 0) {
        resourceList.innerHTML = "<p>No resources found.</p>";
        return;
    }

    resourceArray.forEach(resource => {
        resourceList.innerHTML += `
            <div class="resource-card">
                <h3>${resource.name}</h3>
                <p><strong>Category:</strong> ${resource.category}</p>
                <p>${resource.description}</p>

                ${resource.link ?
                `<a href="${resource.link}" target="_blank">
                    Open Resource
                </a>` : ""}

                <br>

                <button class="delete-btn"
                    onclick="deleteResource(${resource.id})">
                    Delete
                </button>
            </div>
        `;
    });
}

function deleteResource(id) {
    resources = resources.filter(resource => resource.id !== id);

    localStorage.setItem("resources", JSON.stringify(resources));

    displayResources();
}

function clearForm() {
    document.getElementById("resourceName").value = "";
    document.getElementById("resourceCategory").value = "";
    document.getElementById("resourceDescription").value = "";
    document.getElementById("resourceLink").value = "";
}

function searchResources() {
    const searchText =
        document.getElementById("searchInput").value.toLowerCase();

    const filteredResources = resources.filter(resource =>
        resource.name.toLowerCase().includes(searchText) ||
        resource.category.toLowerCase().includes(searchText)
    );

    displayResources(filteredResources);
}

function filterResources() {
    const category =
        document.getElementById("filterCategory").value;

    if (category === "All") {
        displayResources();
    } else {
        const filteredResources = resources.filter(resource =>
            resource.category === category
        );

        displayResources(filteredResources);
    }
}

displayResources();